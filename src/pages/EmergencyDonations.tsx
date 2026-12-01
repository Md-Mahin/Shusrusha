import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Coins,
  HeartHandshake,
  ShieldCheck,
  Building2,
  PlusCircle,
  X,
  CheckCircle2
} from "lucide-react";
import DonationCoinAnimation from "../components/DonationCoinAnimation";
import { useLanguage } from "../context/LanguageContext";

interface DonationCampaign {
  id: string;
  patientName: string;
  age: number;
  condition: string;
  hospital: string;
  doctorInCharge: string;
  targetAmount: number;
  raisedAmount: number;
  donorsCount: number;
  urgency: "Emergency (48 Hours)" | "High Priority" | "Moderate";
  category: "Pediatric Surgery" | "Cancer & Chemo" | "Trauma ICU" | "Organ / Dialysis";
  verifiedDocNumber: string;
  story: string;
}

const INITIAL_CAMPAIGNS: DonationCampaign[] = [
  {
    id: "camp-1",
    patientName: "Baby Aayan",
    age: 3,
    condition: "Ventricular Septal Defect (Congenital Heart Defect)",
    hospital: "National Institute of Cardiovascular Diseases (NICVD), Dhaka",
    doctorInCharge: "Prof. Dr. M. A. Hasan, Chief Cardiac Surgeon",
    targetAmount: 180000,
    raisedAmount: 124500,
    donorsCount: 88,
    urgency: "Emergency (48 Hours)",
    category: "Pediatric Surgery",
    verifiedDocNumber: "NICVD-SURG-2026-904",
    story:
      "Aayan requires urgent surgical patch closure of a large VSD before irreversible pulmonary hypertension develops. Family is a rickshaw-puller household with verified hospital invoice."
  },
  {
    id: "camp-2",
    patientName: "Khadija Begum",
    age: 48,
    condition: "Acute Myeloid Leukemia (Chemotherapy Phase 2)",
    hospital: "Dhaka Medical College Hospital (Hematology Ward)",
    doctorInCharge: "Dr. Farhana Yasmin, Associate Consultant",
    targetAmount: 90000,
    raisedAmount: 52000,
    donorsCount: 42,
    urgency: "High Priority",
    category: "Cancer & Chemo",
    verifiedDocNumber: "DMCH-ONCO-8821",
    story:
      "Requires second cycle of cytarabine chemotherapy and supportive platelet transfusions. Direct hospital escrow account settlement."
  },
  {
    id: "camp-3",
    patientName: "Sumon Hawlader",
    age: 29,
    condition: "Multiple Traumatic Fractures & Subdural Hematoma",
    hospital: "Square Hospital Trauma Center / DMCH Emergency",
    doctorInCharge: "Dr. Tanvir Ahmed, Neurotrauma Specialist",
    targetAmount: 250000,
    raisedAmount: 215000,
    donorsCount: 164,
    urgency: "Emergency (48 Hours)",
    category: "Trauma ICU",
    verifiedDocNumber: "SQH-TRAUMA-4412",
    story:
      "Victim of a severe highway road accident. Successfully underwent emergency craniotomy; remaining balance is for 6 days of intensive ICU monitoring."
  },
  {
    id: "camp-4",
    patientName: "Nusrat Jahan",
    age: 14,
    condition: "Beta Thalassemia Major (Iron Chelation Therapy)",
    hospital: "Sir Salimullah Medical College (Mitford Hospital)",
    doctorInCharge: "Dr. Kazi Rafiqul, Pediatric Hematologist",
    targetAmount: 60000,
    raisedAmount: 43500,
    donorsCount: 31,
    urgency: "Moderate",
    category: "Organ / Dialysis",
    verifiedDocNumber: "SSMC-PEDI-1104",
    story:
      "Bi-weekly blood transfusions and 6-month supply of oral iron chelator (Deferasirox) to prevent cardiac hemosiderosis."
  }
];

export default function EmergencyDonations() {
  const { t, isBn } = useLanguage();
  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(INITIAL_CAMPAIGNS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [donatedToast, setDonatedToast] = useState<string | null>(null);

  // Mock Form State
  const [mockName, setMockName] = useState("Sabbir Hossain");
  const [mockAge, setMockAge] = useState("28");
  const [mockCondition, setMockCondition] = useState("Kidney Failure - Emergency Dialysis & AV Fistula Surgery");
  const [mockHospital, setMockHospital] = useState("National Institute of Kidney Diseases & Urology (NIKDU)");
  const [mockTarget, setMockTarget] = useState("120000");
  const [mockDoctor, setMockDoctor] = useState("Prof. Dr. M. R. Talukder (Reg #A-39912)");
  const [mockStory, setMockStory] = useState(
    "Patient requires emergency AV Fistula surgery and 8 dialysis cycles. Hospital admission certificate and diagnostic bills verified."
  );

  const handleCreateMockAppeal = (e: React.FormEvent) => {
    e.preventDefault();
    const created: DonationCampaign = {
      id: `camp-${Date.now()}`,
      patientName: mockName.trim() || "Anonymous Patient",
      age: Number(mockAge) || 30,
      condition: mockCondition.trim() || "Emergency Surgery",
      hospital: mockHospital.trim() || "Dhaka Medical College Hospital",
      doctorInCharge: mockDoctor.trim() || "Consultant Surgeon",
      targetAmount: Number(mockTarget) || 100000,
      raisedAmount: 5000,
      donorsCount: 1,
      urgency: "Emergency (48 Hours)",
      category: "Organ / Dialysis",
      verifiedDocNumber: `VERIFIED-${Math.floor(1000 + Math.random() * 9000)}`,
      story: mockStory.trim()
    };

    setCampaigns([created, ...campaigns]);
    setIsModalOpen(false);
    setDonatedToast(
      isBn
        ? `${created.patientName}-এর জন্য আপনার জরুরি তহবিল আবেদন হাসপাতাল নিষ্পত্তির জন্য জমা দেওয়া হয়েছে!`
        : `Your emergency funding appeal for ${created.patientName} has been submitted for hospital settlement!`
    );
    setTimeout(() => setDonatedToast(null), 4000);
  };

  const handleSimulateDonation = (campaignId: string, amount: number) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id === campaignId) {
          const newRaised = Math.min(c.targetAmount, c.raisedAmount + amount);
          return {
            ...c,
            raisedAmount: newRaised,
            donorsCount: c.donorsCount + 1
          };
        }
        return c;
      })
    );
    setDonatedToast(
      isBn
        ? `bKash/Nagad ডেমো গেটওয়ের মাধ্যমে ৳ ${amount.toLocaleString()} অনুদান সফলভাবে যুক্ত হয়েছে!`
        : `৳ ${amount.toLocaleString()} simulated contribution successfully credited via bKash/Nagad mock gateway!`
    );
    setTimeout(() => setDonatedToast(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* 1. TOP ANIMATED COIN-INTO-BANK BANNER */}
      <DonationCoinAnimation />

      {/* 2. HEADER & CREATE APPEAL BUTTON */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
            {t("Verified Emergency Medical Crowdfunding", "যাচাইকৃত জরুরি চিকিৎসা তহবিল")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl">
            {t("Direct patient funding with strict hospital bill settlement. Zero intermediary fees.", "হাসপাতালের বিলের বিপরীতে সরাসরি রোগী সহায়তা। কোনো মধ্যস্থতাকারী ফি নেই।")}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-xs self-start md:self-auto"
        >
          <PlusCircle size={17} />
          <span>{t("Request Emergency Funding", "জরুরি তহবিলের আবেদন")}</span>
        </button>
      </div>

      {/* Success Notification */}
      <AnimatePresence>
        {donatedToast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-2xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-xs"
          >
            <CheckCircle2 size={18} />
            <span>{donatedToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. ACTIVE CAMPAIGNS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {campaigns.map((camp) => {
          const percent = Math.min(100, Math.round((camp.raisedAmount / camp.targetAmount) * 100));
          return (
            <div
              key={camp.id}
              className="bg-white border border-[#E7EFEB] rounded-3xl p-6 shadow-xs space-y-4 hover:border-[#087F68]/40 transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Tag row */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      camp.urgency.includes("48 Hours")
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {camp.urgency.includes("48 Hours")
                      ? t("Emergency (48 Hours)", "জরুরি (৪৮ ঘণ্টা)")
                      : camp.urgency === "Moderate"
                      ? t("Moderate", "মাঝারি")
                      : camp.urgency}
                  </span>

                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                    {t(camp.category)}
                  </span>
                </div>

                {/* Patient & Condition */}
                <div>
                  <h4 className="font-extrabold text-base sm:text-lg text-[#172D2A] leading-snug">
                    {camp.patientName} ({camp.age}{t("y", " বছর")})
                  </h4>
                  <p className="text-xs font-bold text-[#087F68] mt-0.5">{t(camp.condition)}</p>
                  <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                    <Building2 size={12} className="shrink-0" />
                    <span className="line-clamp-1">{camp.hospital}</span>
                  </p>
                </div>

                {/* Story */}
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                  {t(camp.story)}
                </p>

                {/* Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#172D2A]">
                      ৳ {camp.raisedAmount.toLocaleString()} <span className="text-gray-400 font-normal">{t("raised", "সংগৃহীত")}</span>
                    </span>
                    <span className="text-gray-500 font-semibold">{t("Goal:", "লক্ষ্য:")} ৳ {camp.targetAmount.toLocaleString()}</span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#087F68] to-emerald-400 transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-400 pt-0.5">
                    <span>{percent}% {t("funded", "সংগ্রহ সম্পন্ন")}</span>
                    <span>{camp.donorsCount} {t("verified donors", "জন যাচাইকৃত দাতা")}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleSimulateDonation(camp.id, 500)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#087F68] border border-emerald-200 font-bold text-xs transition cursor-pointer"
                  >
                    + ৳ 500
                  </button>
                  <button
                    onClick={() => handleSimulateDonation(camp.id, 1000)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#087F68] border border-emerald-200 font-bold text-xs transition cursor-pointer"
                  >
                    + ৳ 1,000
                  </button>
                </div>

                <button
                  onClick={() => handleSimulateDonation(camp.id, 2000)}
                  className="px-4 py-1.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <HeartHandshake size={14} />
                  <span>{t("Donate Online", "অনলাইনে দান করুন")}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. MODAL: CREATE DONATION REQUEST */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-100 space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Coins size={20} className="text-[#087F68]" />
                  <h3 className="font-extrabold text-lg text-[#172D2A]">{t("Request Medical Donation", "চিকিৎসা সহায়তার আবেদন")}</h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateMockAppeal} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Patient Name:", "রোগীর নাম:")}</label>
                    <input
                      type="text"
                      value={mockName}
                      onChange={(e) => setMockName(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Age:", "বয়স:")}</label>
                    <input
                      type="number"
                      value={mockAge}
                      onChange={(e) => setMockAge(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">{t("Diagnosis / Surgical Procedure:", "রোগ নির্ণয় / অস্ত্রোপচার:")}</label>
                  <input
                    type="text"
                    value={mockCondition}
                    onChange={(e) => setMockCondition(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">{t("Treating Hospital & Department:", "চিকিৎসাধীন হাসপাতাল ও বিভাগ:")}</label>
                  <input
                    type="text"
                    value={mockHospital}
                    onChange={(e) => setMockHospital(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Target Needed (৳ BDT):", "প্রয়োজনীয় তহবিল (৳ BDT):")}</label>
                    <input
                      type="number"
                      value={mockTarget}
                      onChange={(e) => setMockTarget(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-bold text-[#087F68]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Treating Doctor BMDC ID:", "চিকিৎসকের BMDC আইডি:")}</label>
                    <input
                      type="text"
                      value={mockDoctor}
                      onChange={(e) => setMockDoctor(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">{t("Clinical Summary & Medical Background:", "চিকিৎসার সারসংক্ষেপ ও বিবরণ:")}</label>
                  <textarea
                    rows={3}
                    value={mockStory}
                    onChange={(e) => setMockStory(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs leading-relaxed"
                  />
                </div>

                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#087F68] shrink-0" />
                  <span>
                    {isBn ? (
                      <><b>সরাসরি বিল নিষ্পত্তির নিশ্চয়তা:</b> অনুদানের অর্থ সরাসরি {mockHospital}-এর বিলিং কাউন্টারে পাঠানো হয়।</>
                    ) : (
                      <><b>Direct Settlement Guarantee:</b> Donated amounts are remitted directly to the billing counter of {mockHospital}.</>
                    )}
                  </span>
                </div>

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
                    {t("Publish Verified Appeal", "যাচাইকৃত আবেদন প্রকাশ করুন")}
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
