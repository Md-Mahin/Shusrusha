import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Star,
  MessageSquarePlus,
  ShieldCheck,
  Building2,
  Ambulance,
  Pill,
  UserCheck,
  CheckCircle2,
  X,
  Sparkles,
  Search,
  Filter,
  AlertCircle
} from "lucide-react";
import type {
  ReviewCategory,
  ReviewItem
} from "../utils/mockReviews";
import {
  REVIEWABLE_ENTITIES,
  getStoredReviews,
  saveNewReview,
  canRoleReviewCategory
} from "../utils/mockReviews";
import { useLanguage } from "../context/LanguageContext";

interface ReviewSystemProps {
  initialCategory?: ReviewCategory | "all";
  currentRole?: "Doctor" | "Patient" | "Ambulance";
  lockedCategory?: ReviewCategory;
  title?: string;
  subtitle?: string;
  hideHeaderTitle?: boolean;
  allowWriteReview?: boolean;
}

export default function ReviewSystem({
  initialCategory = "all",
  currentRole = "Patient",
  lockedCategory,
  title = "Healthcare Trust & Verification Network",
  subtitle = "Doctors and patients submit transparent reviews on medicine authenticity, pharmacy stock, emergency ambulances, and pharmaceutical supply chains.",
  hideHeaderTitle = false,
  allowWriteReview
}: ReviewSystemProps) {
  const { t, isBn } = useLanguage();
  // Ambulances are strictly service providers and cannot give reviews to anything
  const canWrite =
    allowWriteReview !== undefined
      ? allowWriteReview
      : currentRole !== "Ambulance";

  const [selectedCategory, setSelectedCategory] = useState<ReviewCategory | "all">(
    lockedCategory || initialCategory
  );
  const [reviews, setReviews] = useState<ReviewItem[]>(getStoredReviews());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Determine starting role and target based on role restrictions
  const defaultRole: "Doctor" | "Patient" =
    currentRole === "Doctor" ? "Doctor" : "Patient";

  const getValidDefaultTargetId = (role: "Doctor" | "Patient", locked?: ReviewCategory) => {
    if (locked) {
      const match = REVIEWABLE_ENTITIES.find((e) => e.category === locked);
      if (match) return match.id;
    }
    if (role === "Doctor") {
      const docAllowed = REVIEWABLE_ENTITIES.find(
        (e) => e.category === "pharmacy" || e.category === "supplier"
      );
      if (docAllowed) return docAllowed.id;
    }
    return REVIEWABLE_ENTITIES[0].id;
  };

  // Modal Form State
  const [authorRole, setAuthorRole] = useState<"Doctor" | "Patient">(defaultRole);
  const [authorName, setAuthorName] = useState(
    defaultRole === "Doctor" ? "Dr. Ayesha Rahman, MBBS" : "Mahin (Patient)"
  );
  const [targetId, setTargetId] = useState<string>(
    getValidDefaultTargetId(defaultRole, lockedCategory)
  );
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [comment, setComment] = useState("");
  const [successToast, setSuccessToast] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedEntity = REVIEWABLE_ENTITIES.find((e) => e.id === targetId) || REVIEWABLE_ENTITIES[0];

  // Scope reviews strictly according to user privacy and role policy:
  // 1. One patient can only see reviews given by them (Mahin).
  // 2. Doctors can only see reviews of suppliers, pharmacy they have given, OR the reviews that their own patient gave them.
  const roleScopedReviews = reviews.filter((r) => {
    if (currentRole === "Patient") {
      // Patient can ONLY see reviews given by them (Mahin)
      const isGivenByPatient =
        r.authorRole === "Patient" &&
        (r.authorName.toLowerCase().includes("mahin") || r.isCurrentUser === true);
      return isGivenByPatient;
    }

    if (currentRole === "Doctor") {
      // Doctors can only see:
      // 1. Reviews of suppliers and pharmacies they have given
      const isReviewGivenByDoctor =
        r.authorRole === "Doctor" &&
        (r.category === "pharmacy" || r.category === "supplier") &&
        (r.authorName.toLowerCase().includes("ayesha") || r.isCurrentUser === true);

      // 2. Reviews that their own patient gave them (Dr. Ayesha Rahman)
      const isPatientReviewForDoctor =
        r.category === "doctor" &&
        (r.targetId === "doc-ayesha" || r.targetName.toLowerCase().includes("ayesha"));

      return isReviewGivenByDoctor || isPatientReviewForDoctor;
    }

    if (currentRole === "Ambulance" || lockedCategory === "ambulance") {
      return r.category === "ambulance";
    }

    return true;
  });

  const filteredReviews = roleScopedReviews.filter((r) => {
    const matchesCat =
      lockedCategory
        ? r.category === lockedCategory
        : selectedCategory === "all"
        ? true
        : r.category === selectedCategory;
    const matchesSearch =
      r.targetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.authorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleRoleChange = (newRole: "Doctor" | "Patient") => {
    // If locked to ambulance or doctor, doctor role cannot be selected
    if (newRole === "Doctor" && (lockedCategory === "ambulance" || lockedCategory === "doctor")) {
      return;
    }
    setAuthorRole(newRole);
    setErrorMessage(null);
    if (newRole === "Doctor") {
      setAuthorName("Dr. Ayesha Rahman, MBBS");
      // If currently selected target is an ambulance or doctor, reset to first allowed pharmacy or supplier
      if (selectedEntity.category === "ambulance" || selectedEntity.category === "doctor") {
        const firstDocAllowed = REVIEWABLE_ENTITIES.find(
          (e) => e.category === "pharmacy" || e.category === "supplier"
        );
        if (firstDocAllowed) setTargetId(firstDocAllowed.id);
      }
    } else {
      setAuthorName("Mahin (Patient)");
    }
  };

  const openReviewModal = () => {
    if (!canWrite) return;
    setErrorMessage(null);
    const roleToUse: "Doctor" | "Patient" =
      currentRole === "Doctor" ? "Doctor" : "Patient";

    setAuthorRole(roleToUse);
    setAuthorName(roleToUse === "Doctor" ? "Dr. Ayesha Rahman, MBBS" : "Mahin (Patient)");
    setTargetId(getValidDefaultTargetId(roleToUse, lockedCategory));
    setRating(5);
    setReviewTitle("");
    setComment("");
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!comment.trim() || !reviewTitle.trim()) return;

    // Strict validation: Doctors CANNOT review ambulances or fellow doctors!
    if (!canRoleReviewCategory(authorRole, selectedEntity.category)) {
      setErrorMessage(
        t(
          "Policy Error: Doctors are not permitted to review ambulances or doctors. Only patients can submit reviews for them.",
          "নীতিমালা ত্রুটি: চিকিৎসকরা অ্যাম্বুলেন্স বা অন্য চিকিৎসকের রিভিউ দিতে পারবেন না। শুধুমাত্র রোগীরা তাদের রিভিউ দিতে পারবেন।"
        )
      );
      return;
    }

    try {
      const newRev = saveNewReview({
        targetId: selectedEntity.id,
        targetName: selectedEntity.name,
        category: selectedEntity.category,
        targetSubtext: selectedEntity.subtitle,
        rating,
        authorName: authorName.trim() || (authorRole === "Doctor" ? "Dr. Consultant" : "Verified Patient"),
        authorRole,
        title: reviewTitle.trim(),
        comment: comment.trim(),
        tags: selectedEntity.criteriaLabels.slice(0, 3),
        verifiedBadge: authorRole === "Doctor" ? "Verified Doctor Clinical Review" : "Verified Patient Review",
        criteriaRatings: selectedEntity.criteriaLabels.map((label) => ({
          label,
          score: rating
        }))
      });

      setReviews([newRev, ...reviews.filter((r) => r.id !== newRev.id)]);
      setIsModalOpen(false);
      setReviewTitle("");
      setComment("");
      setSuccessToast(true);
      setTimeout(() => setSuccessToast(false), 4000);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("An unexpected error occurred while saving the review.");
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. HEADER & ACTION BAR */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        {!hideHeaderTitle && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DFF5EE] text-[#087F68] text-xs font-bold">
                <Sparkles size={14} />
                <span>{t("Transparent Healthcare Rating System", "স্বচ্ছ স্বাস্থ্যসেবা রেটিং নেটওয়ার্ক")}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#172D2A] tracking-tight">{t(title)}</h2>
              {subtitle && (
                <p className="text-xs sm:text-sm text-gray-500 max-w-2xl">{t(subtitle)}</p>
              )}
            </div>

            {canWrite ? (
              <button
                onClick={openReviewModal}
                className="px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-xs whitespace-nowrap self-start md:self-auto"
              >
                <MessageSquarePlus size={16} />
                <span>{currentRole === "Doctor" ? t("Write Doctor Audit") : t("Write a Review")}</span>
              </button>
            ) : (
              <div className="px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-gray-500 font-semibold text-xs flex items-center gap-2 self-start md:self-auto">
                <ShieldCheck size={15} className="text-[#087F68]" />
                <span>{t("Verified Patient Ratings Only")}</span>
              </div>
            )}
          </div>
        )}

        {/* Search & Category Filter Tabs */}
        <div className={`${hideHeaderTitle ? "" : "pt-2 border-t border-gray-100"} flex flex-col lg:flex-row lg:items-center justify-between gap-3`}>
          {/* Search Box */}
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("Search pharmacy, ambulance, company...", "ফার্মেসি, অ্যাম্বুলেন্স বা কোম্পানি খুঁজুন...")}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#087F68]"
            />
          </div>

          {/* Filter Chips (if not locked) */}
          {!lockedCategory && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-semibold">
              {(currentRole === "Doctor"
                ? [
                    { id: "all" as const, label: "All Audits & Feedback", icon: Filter },
                    { id: "pharmacy" as const, label: "Pharmacies", icon: Pill },
                    { id: "supplier" as const, label: "Drug Companies & Suppliers", icon: Building2 }
                  ]
                : [
                    { id: "all" as const, label: "All Reviews", icon: Filter },
                    { id: "pharmacy" as const, label: "Pharmacies", icon: Pill },
                    { id: "supplier" as const, label: "Drug Companies & Suppliers", icon: Building2 },
                    { id: "ambulance" as const, label: "Ambulances", icon: Ambulance },
                    { id: "doctor" as const, label: "Doctors", icon: UserCheck },
                    { id: "hospital" as const, label: "Hospitals", icon: Building2 }
                  ]
              ).map((tab) => {
                const Icon = tab.icon;
                const isSelected = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id as typeof selectedCategory)}
                    className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? "bg-[#087F68] text-white shadow-xs font-bold"
                        : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon size={13} />
                    <span>{t(tab.label)}</span>
                  </button>
                );
              })}
            </div>
          )}

          {hideHeaderTitle && canWrite && (
            <button
              type="button"
              onClick={openReviewModal}
              className="px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus size={15} aria-hidden="true" />
              <span>{currentRole === "Doctor" ? t("Write Doctor Audit") : t("Write a Review")}</span>
            </button>
          )}
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 2. SUCCESS TOAST ALERT                               */}
      {/* ---------------------------------------------------- */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] flex items-center gap-3 text-xs sm:text-sm font-bold shadow-xs"
          >
            <CheckCircle2 size={18} className="text-[#087F68]" />
            <span>{t("Thank you! Your verified review has been submitted to the Shusrusha network.", "ধন্যবাদ! আপনার যাচাইকৃত রিভিউ শুশ্রূষা নেটওয়ার্কে জমা হয়েছে।")}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------------------------------------------- */}
      {/* 3. REVIEWS FEED LIST                                 */}
      {/* ---------------------------------------------------- */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center space-y-2">
            <p className="text-gray-500 font-semibold text-sm">
              {currentRole === "Patient"
                ? t("You haven't submitted any reviews in this category yet.", "আপনি এখনো এই বিভাগে কোনো রিভিউ জমা দেননি।")
                : currentRole === "Doctor"
                ? t("No clinical audits or patient feedback found in this category.", "এই বিভাগে কোনো ক্লিনিক্যাল অডিট বা রোগীর মতামত পাওয়া যায়নি।")
                : t("No reviews found matching your search.", "আপনার অনুসন্ধানের সাথে কোনো রিভিউ মেলেনি।")}
            </p>
            {currentRole === "Patient" && (
              <p className="text-xs text-gray-400">
                {t('Click "Write a Review" above to submit verified feedback on pharmacies, suppliers, ambulances, or doctors.', 'ফার্মেসি, সরবরাহকারী, অ্যাম্বুলেন্স বা ডাক্তারদের বিষয়ে মতামত জানাতে উপরে "রিভিউ লিখুন" বাটনে ক্লিক করুন।')}
              </p>
            )}
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="text-xs font-bold text-[#087F68] hover:underline cursor-pointer"
            >
              {t("Reset filters", "ফিল্টার রিসেট করুন")}
            </button>
          </div>
        ) : (
          filteredReviews.map((rev) => {
            const isDoctorReview = rev.authorRole === "Doctor";
            return (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-[#E7EFEB] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4 hover:border-[#087F68]/40 transition"
              >
                {/* Header row: Target + Rating */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div className="flex items-start sm:items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                        rev.category === "pharmacy"
                          ? "bg-teal-50 text-[#087F68]"
                          : rev.category === "supplier"
                          ? "bg-purple-50 text-purple-600"
                          : rev.category === "ambulance"
                          ? "bg-rose-50 text-rose-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {rev.category === "pharmacy" && <Pill size={19} />}
                      {rev.category === "supplier" && <Building2 size={19} />}
                      {rev.category === "ambulance" && <Ambulance size={19} />}
                      {rev.category === "doctor" && <UserCheck size={19} />}
                      {rev.category === "hospital" && <Building2 size={19} />}
                    </div>

                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A] leading-tight">
                        {rev.targetName}
                      </h4>
                      <p className="text-[11px] text-gray-500">{t(rev.targetSubtext)}</p>
                    </div>
                  </div>

                  {/* Stars + Date */}
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          className={
                            star <= rev.rating
                              ? "text-amber-400 fill-amber-400"
                              : "text-gray-200"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-xs font-black text-gray-800">{rev.rating}.0</span>
                    <span className="text-[11px] text-gray-400">• {t(rev.date)}</span>
                  </div>
                </div>

                {/* Review Content */}
                <div className="space-y-1.5">
                  <h5 className="font-bold text-sm text-[#172D2A]">{t(rev.title)}</h5>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t(rev.comment)}</p>
                </div>

                {/* Tags & Author Info */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-gray-100 text-xs">
                  <div className="flex items-center flex-wrap gap-1.5">
                    {rev.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 font-medium text-[10px]"
                      >
                        ✓ {t(tag)}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {currentRole === "Doctor" && rev.category === "doctor" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 size={12} />
                        <span>{t("Patient Consult Feedback for You", "আপনার প্রতি রোগীর পরামর্শ মতামত")}</span>
                      </span>
                    )}

                    {currentRole === "Patient" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#DFF5EE] text-[#087F68] border border-[#087F68]/30">
                        <CheckCircle2 size={12} />
                        <span>{t("Submitted by You", "আপনার দ্বারা প্রদত্ত")}</span>
                      </span>
                    )}

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isDoctorReview
                          ? "bg-purple-50 text-purple-700 border border-purple-200"
                          : "bg-blue-50 text-blue-700 border border-blue-200"
                      }`}
                    >
                      <ShieldCheck size={12} />
                      <span>
                        {rev.verifiedBadge
                          ? isBn
                            ? isDoctorReview
                              ? "যাচাইকৃত ডাক্তার অডিট"
                              : "যাচাইকৃত রোগীর রিভিউ"
                            : rev.verifiedBadge
                          : isDoctorReview
                          ? t("Doctor Review", "ডাক্তারের রিভিউ")
                          : t("Patient Review", "রোগীর রিভিউ")}
                      </span>
                    </span>

                    <span className="text-gray-500 text-[11px] font-semibold">
                      {t("by", "লিখেছেন:")} <b>{rev.authorName === "Mahin (Patient)" ? t("Mahin (Patient)", "মাহিন (রোগী)") : rev.authorName}</b>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* ---------------------------------------------------- */}
      {/* 4. MODAL: WRITE A NEW REVIEW                         */}
      {/* ---------------------------------------------------- */}
      <AnimatePresence>
        {isModalOpen && canWrite && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-gray-100 space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquarePlus size={20} className="text-[#087F68]" />
                  <h3 className="font-extrabold text-lg text-[#172D2A]">{t("Write a Verified Healthcare Review", "যাচাইকৃত স্বাস্থ্যসেবা রিভিউ লিখুন")}</h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                {/* Reviewer Role Toggle */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-gray-700 block">{t("I am submitting as:", "আমি রিভিউ দিচ্ছি হিসেবে:")}</label>
                    {lockedCategory === "ambulance" ? (
                      <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                        {t("Patients Only", "শুধুমাত্র রোগীদের জন্য")}
                      </span>
                    ) : currentRole === "Doctor" ? (
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                        {t("Doctor Portal Mode", "ডাক্তার পোর্টাল মোড")}
                      </span>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={currentRole === "Doctor"}
                      onClick={() => handleRoleChange("Patient")}
                      className={`p-2.5 rounded-xl border font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition ${
                        authorRole === "Patient"
                          ? "bg-[#DFF5EE] text-[#087F68] border-[#087F68]"
                          : currentRole === "Doctor"
                          ? "opacity-50 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-400"
                          : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-xs">{t("Patient / Caregiver", "রোগী / অভিভাবক")}</span>
                      <span className="text-[10px] font-normal opacity-75">{t("All healthcare providers", "সকল স্বাস্থ্যসেবা প্রদানকারী")}</span>
                    </button>

                    <button
                      type="button"
                      disabled={lockedCategory === "ambulance" || lockedCategory === "doctor"}
                      onClick={() => handleRoleChange("Doctor")}
                      className={`p-2.5 rounded-xl border font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition ${
                        authorRole === "Doctor"
                          ? "bg-purple-50 text-purple-700 border-purple-600"
                          : (lockedCategory === "ambulance" || lockedCategory === "doctor")
                          ? "opacity-40 cursor-not-allowed bg-gray-100 border-gray-200 text-gray-400"
                          : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-xs">{t("Registered Doctor", "নিবন্ধিত চিকিৎসক")}</span>
                      <span className="text-[10px] font-normal opacity-75">{t("Pharmacies & Suppliers only", "শুধুমাত্র ফার্মেসি ও সরবরাহকারী")}</span>
                    </button>
                  </div>
                </div>

                {/* Role Specific Policy Notice */}
                {authorRole === "Doctor" ? (
                  <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-purple-900 text-xs flex items-start gap-2.5">
                    <ShieldCheck size={16} className="text-purple-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">{t("Medical Council Protocol:", "মেডিকেল কাউন্সিল প্রোটোকল:")} </span>
                      <span>
                        {isBn ? (
                          <>চিকিৎসকরা ব্যাচের মান ও কোল্ড-চেইন সুরক্ষার ওপর ভিত্তি করে <b>ফার্মেসি</b> ও <b>ওষুধ সরবরাহকারীদের</b> মূল্যায়ন করেন। <b>চিকিৎসকরা অ্যাম্বুলেন্স বা অন্য চিকিৎসকের রিভিউ দিতে পারবেন না।</b></>
                        ) : (
                          <>Doctors evaluate <b>Pharmacies</b> and <b>Medicine Suppliers</b> on batch quality and cold-chain compliance. <b>Doctors cannot review ambulances or fellow doctors.</b></>
                        )}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] text-xs flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#087F68] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">{t("Patient Review Authority:", "রোগীর রিভিউ অধিকার:")} </span>
                      <span>
                        {isBn ? (
                          <>ফার্মেসি ও ওষুধ কোম্পানির পাশাপাশি শুধুমাত্র রোগীরা <b>অ্যাম্বুলেন্স সেবা</b>, <b>বিশেষজ্ঞ চিকিৎসক</b> ও <b>হাসপাতালের</b> জন্য রিভিউ দিতে পারেন।</>
                        ) : (
                          <>Only patients can submit reviews for <b>Ambulance Services</b> and <b>Specialist Doctors</b>, alongside pharmacies and drug companies.</>
                        )}
                      </span>
                    </div>
                  </div>
                )}

                {/* Target Entity Selector */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-gray-700 block">{t("Select Provider / Company to Review:", "রিভিউ দেওয়ার জন্য প্রতিষ্ঠান/ব্যক্তি নির্বাচন করুন:")}</label>
                    {authorRole === "Doctor" && (
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                        {t("Pharmacies & Suppliers Only", "শুধুমাত্র ফার্মেসি ও সরবরাহকারী")}
                      </span>
                    )}
                  </div>
                  <select
                    value={targetId}
                    onChange={(e) => setTargetId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-semibold text-gray-800"
                  >
                    <optgroup label={t("Pharmacies", "ফার্মেসি")}>
                      {REVIEWABLE_ENTITIES.filter((e) => e.category === "pharmacy").map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.name} ({e.location})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t("Medicine Companies & Suppliers", "ওষুধ কোম্পানি ও সরবরাহকারী")}>
                      {REVIEWABLE_ENTITIES.filter((e) => e.category === "supplier").map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.name}
                        </option>
                      ))}
                    </optgroup>
                    {/* Ambulances and Doctors can ONLY be reviewed by Patients */}
                    {authorRole === "Patient" && (
                      <>
                        <optgroup label={t("Ambulances", "অ্যাম্বুলেন্স")}>
                          {REVIEWABLE_ENTITIES.filter((e) => e.category === "ambulance").map((e) => (
                            <option key={e.id} value={e.id}>
                              {e.name} ({e.subtitle})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label={t("Doctors", "ডাক্তার")}>
                          {REVIEWABLE_ENTITIES.filter((e) => e.category === "doctor").map((e) => (
                            <option key={e.id} value={e.id}>
                              {e.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label={t("Hospitals", "হাসপাতাল")}>
                          {REVIEWABLE_ENTITIES.filter((e) => e.category === "hospital").map((e) => (
                            <option key={e.id} value={e.id}>
                              {e.name} ({e.location})
                            </option>
                          ))}
                        </optgroup>
                      </>
                    )}
                  </select>
                </div>

                {/* Star Rating Selector */}
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">{t("Overall Star Rating:", "সার্বিক রেটিং:")}</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-115 transition cursor-pointer"
                      >
                        <Star
                          size={24}
                          className={
                            star <= (hoverRating || rating)
                              ? "text-amber-400 fill-amber-400"
                              : "text-gray-200"
                          }
                        />
                      </button>
                    ))}
                    <span className="text-xs font-extrabold text-gray-700 ml-2">
                      {rating === 5
                        ? t("5.0 - Exceptional Quality", "৫.০ - অসাধারণ মান")
                        : rating === 4
                        ? t("4.0 - Highly Recommended", "৪.০ - অত্যন্ত সুপারিশকৃত")
                        : rating === 3
                        ? t("3.0 - Average Service", "৩.০ - মোটামুটি সেবা")
                        : t("Needs Improvement", "উন্নতির প্রয়োজন")}
                    </span>
                  </div>
                </div>

                {/* Author Name */}
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">{t("Your Display Name:", "আপনার নাম:")}</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    required
                    placeholder={t("e.g. Dr. Ayesha Rahman or Mahin", "যেমন: Dr. Ayesha Rahman অথবা মাহিন")}
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs text-gray-800"
                  />
                </div>

                {/* Review Headline */}
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">{t("Headline / Summary:", "শিরোনাম / সারসংক্ষেপ:")}</label>
                  <input
                    type="text"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    required
                    placeholder={t("e.g. Oxygen flowmeter verified, accurate metered fare", "যেমন: অক্সিজেন ফ্লোমিটার যাচাইকৃত, সঠিক মিটার ভাড়া")}
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs text-gray-800"
                  />
                </div>

                {/* Detailed Feedback */}
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">{t("Detailed Review & Experience:", "বিস্তারিত মতামত ও অভিজ্ঞতা:")}</label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    placeholder={t("Describe specific details: batch authenticity, driver speed, polite behavior, equipment cleanliness, fair billing...", "বিস্তারিত লিখুন: ওষুধের মান, চালকের গতি, ব্যবহার, সরঞ্জামের পরিচ্ছন্নতা, ন্যায্য বিল...")}
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs text-gray-800 leading-relaxed"
                  />
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 cursor-pointer"
                  >
                    {t("Cancel", "বাতিল")}
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold transition cursor-pointer shadow-xs"
                  >
                    {t("Submit Verified Review", "যাচাইকৃত রিভিউ জমা দিন")}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
