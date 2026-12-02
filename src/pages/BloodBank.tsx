import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Droplets,
  PhoneCall,
  MapPin,
  CheckCircle2,
  Search,
  Send,
  Building2,
  Eye,
  X
} from "lucide-react";
import BloodPumpingAnimation from "../components/BloodPumpingAnimation";
import { useLanguage } from "../context/LanguageContext";

interface Donor {
  id: string;
  name: string;
  bloodGroup: string;
  location: string;
  distance: string;
  lastDonated: string;
  eligible: boolean;
  phone: string;
  donationsCount: number;
  availableStatus: "Available Now" | "On Standby" | "Unavailable";
  componentType: "Whole Blood" | "Platelets PRP" | "Plasma FFP";
}

const DONORS: Donor[] = [
  {
    id: "don-1",
    name: "Tanvir Hasan",
    bloodGroup: "O+",
    location: "Dhanmondi 27, Dhaka",
    distance: "1.2 km away",
    lastDonated: "4 months ago",
    eligible: true,
    phone: "+880 1711-223344",
    donationsCount: 8,
    availableStatus: "Available Now",
    componentType: "Whole Blood"
  },
  {
    id: "don-2",
    name: "Dr. Sumon Ahmed",
    bloodGroup: "O-",
    location: "Shahbagh / DMCH Doctors Hostel",
    distance: "2.4 km away",
    lastDonated: "5 months ago",
    eligible: true,
    phone: "+880 1819-334455",
    donationsCount: 14,
    availableStatus: "Available Now",
    componentType: "Whole Blood"
  },
  {
    id: "don-3",
    name: "Nusrat Jahan",
    bloodGroup: "A+",
    location: "Green Road / Panthapath",
    distance: "1.8 km away",
    lastDonated: "3.5 months ago",
    eligible: true,
    phone: "+880 1912-445566",
    donationsCount: 5,
    availableStatus: "Available Now",
    componentType: "Platelets PRP"
  },
  {
    id: "don-4",
    name: "Kazi Shakil",
    bloodGroup: "B+",
    location: "Mohakhali / ICDDR,B",
    distance: "3.5 km away",
    lastDonated: "6 months ago",
    eligible: true,
    phone: "+880 1610-556677",
    donationsCount: 9,
    availableStatus: "Available Now",
    componentType: "Whole Blood"
  },
  {
    id: "don-5",
    name: "Farhan Chowdhury",
    bloodGroup: "AB+",
    location: "Mirpur 10, Dhaka",
    distance: "4.8 km away",
    lastDonated: "4 months ago",
    eligible: true,
    phone: "+880 1515-667788",
    donationsCount: 6,
    availableStatus: "On Standby",
    componentType: "Plasma FFP"
  },
  {
    id: "don-6",
    name: "Mahfuzur Rahman",
    bloodGroup: "B-",
    location: "Uttara Sector 7, Dhaka",
    distance: "7.2 km away",
    lastDonated: "5 months ago",
    eligible: true,
    phone: "+880 1718-778899",
    donationsCount: 11,
    availableStatus: "Available Now",
    componentType: "Whole Blood"
  }
];

const BLOOD_BANKS = [
  {
    name: "Bangladesh Red Crescent Society Blood Bank",
    location: "Moghbazar, Dhaka",
    hotline: "+880 2-9330188",
    stock: { "O+": 16, "A+": 12, "B+": 20, "AB+": 5, "O-": 3, "B-": 4 },
    services: "24/7 Cross-matching, Screening & Platelet Apheresis"
  },
  {
    name: "Quantum Foundation Blood Lab",
    location: "Shantinagar, Dhaka",
    hotline: "+880 2-9351421",
    stock: { "O+": 24, "A+": 18, "B+": 28, "AB+": 8, "O-": 4, "A-": 3 },
    services: "Nucleic Acid Testing (NAT) tested blood components"
  },
  {
    name: "Sandhani DMCH Unit",
    location: "Dhaka Medical College Hospital",
    hotline: "+880 1712-001122",
    stock: { "O+": 10, "A+": 8, "B+": 14, "AB+": 4, "O-": 2, "B-": 2 },
    services: "Voluntary donor screening and emergency ward supply"
  }
];

export default function BloodBank() {
  const { t, isBn } = useLanguage();
  const [selectedGroup, setSelectedGroup] = useState<string>("All");
  const [selectedComponent, setSelectedComponent] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [broadcastToast, setBroadcastToast] = useState<string | null>(null);
  const detailsDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    if (selectedDonor) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedDonor]);

  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = "";
      setSelectedDonor(null);
    };
    dialog.addEventListener("close", handleNativeClose);

    // Fallback light-dismiss only when native closedby attribute is unsupported
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("close", handleNativeClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, []);

  // Filter Donors based on patient requirements
  const filteredDonors = DONORS.filter((d) => {
    const matchGroup = selectedGroup === "All" || d.bloodGroup === selectedGroup;
    const matchComponent = selectedComponent === "All" || d.componentType === selectedComponent;
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.location.toLowerCase().includes(search.toLowerCase()) ||
      d.bloodGroup.toLowerCase().includes(search.toLowerCase());
    return matchGroup && matchComponent && matchSearch;
  });

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRequestModalOpen(false);
    setBroadcastToast(
      t(
        "Emergency Blood Broadcast transmitted to 42 nearby volunteer donors and Red Crescent!",
        "নিকটস্থ ৪২ জন স্বেচ্ছাসেবী রক্তদাতা এবং রেড ক্রিসেন্টের কাছে জরুরি রক্তের অনুরোধ পাঠানো হয়েছে!"
      )
    );
    setTimeout(() => setBroadcastToast(null), 4000);
  };

  return (
    <div className="space-y-4">
      {/* 1. TOP ANIMATED BLOOD PUMPING BANNER */}
      <BloodPumpingAnimation />

      {/* 2 & 3. SIDE-BY-SIDE BLOOD GROUP SELECTOR (LEFT) & TRACKER + BROADCAST CTA (RIGHT) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px] gap-4 items-stretch">
        {/* LEFT DIV: PATIENT BLOOD REQUIREMENT SELECTOR (Blood Group Pills) */}
        <div className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-3.5 flex flex-col justify-between min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
            <div className="flex items-center gap-2">
              <Droplets size={16} className="text-rose-600 shrink-0" aria-hidden="true" />
              <h4 className="font-extrabold text-sm text-[#172D2A]">
                {t("Select Patient's Required Blood Group:", "রোগীর প্রয়োজনীয় রক্তের গ্রুপ নির্বাচন করুন:")}
              </h4>
            </div>
            <span className="text-xs text-gray-500 font-semibold whitespace-nowrap">
              {t("Matched Donors:", "মিলে যাওয়া রক্তদাতা:")} {filteredDonors.length} {t("Found", "জন পাওয়া গেছে")}
            </span>
          </div>

          {/* Group Selector Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs font-bold">
            {["All", "O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                aria-pressed={selectedGroup === grp}
                className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer font-black shrink-0 ${
                  selectedGroup === grp
                    ? "bg-rose-600 text-white shadow-xs"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {grp === "All" ? t("All", "সব") : grp}
              </button>
            ))}
          </div>

          {/* Component & Search Row */}
          <div className="grid grid-cols-1 xl:grid-cols-[auto_minmax(0,1fr)] gap-2.5 items-center pt-0.5">
            {/* Component Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-semibold">
              {[
                { id: "All", label: t("All", "সব") },
                { id: "Whole Blood", label: t("Whole Blood", "সম্পূর্ণ রক্ত") },
                { id: "Platelets PRP", label: t("Platelets PRP", "প্লাটিলেট (PRP)") },
                { id: "Plasma FFP", label: t("Plasma FFP", "প্লাজমা (FFP)") },
              ].map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedComponent(comp.id)}
                  aria-pressed={selectedComponent === comp.id}
                  className={`px-2.5 py-1.5 rounded-lg transition whitespace-nowrap cursor-pointer ${
                    selectedComponent === comp.id
                      ? "bg-[#087F68] text-white font-bold"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {comp.label}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("Search donor name, area (Dhanmondi, Shahbagh)...", "রক্তদাতার নাম বা এলাকা খুঁজুন (ধানমন্ডি, শাহবাগ)...")}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-rose-500"
              />
            </div>
          </div>
        </div>

        {/* RIGHT DIV: TRACKER HEADER & BROADCAST URGENT BLOOD REQUEST BUTTON ON RIGHT */}
        <div className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-black text-[#172D2A] leading-snug">
              {t("Donor Matching & Blood Bank Tracker", "রক্তদাতা অনুসন্ধান ও ব্লাড ব্যাংক")}
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t("Broadcast an instant emergency alert to nearby verified blood donors and Red Crescent.", "নিকটস্থ যাচাইকৃত রক্তদাতা ও রেড ক্রিসেন্টে তাৎক্ষণিক জরুরি অনুরোধ পাঠান।")}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsRequestModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Send size={15} aria-hidden="true" />
              <span>{t("Broadcast Urgent Blood Request", "জরুরি রক্তের অনুরোধ পাঠান")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Broadcast Toast Notification */}
      <AnimatePresence>
        {broadcastToast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-xs"
          >
            <CheckCircle2 size={18} className="text-rose-600" />
            <span>{broadcastToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4 & 5. SIDE-BY-SIDE VOLUNTEER DONORS (LEFT) & CENTRAL BLOOD BANKS (RIGHT) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* LEFT DIV: MATCHED VOLUNTEER DONORS */}
        <div className="xl:col-span-7 bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-3.5 min-w-0 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <Droplets size={17} className="text-rose-600 shrink-0" aria-hidden="true" />
              <h3 className="font-extrabold text-sm sm:text-[15px] text-[#172D2A]">
                {t("Verified Nearby Volunteer Donors", "নিকটস্থ যাচাইকৃত স্বেচ্ছাসেবী রক্তদাতা")}
              </h3>
            </div>
            <span className="text-xs font-bold bg-rose-50 text-rose-700 border border-rose-100 px-2.5 py-0.5 rounded-full shrink-0">
              {filteredDonors.length}
            </span>
          </div>

          {filteredDonors.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center space-y-2">
              <p className="text-sm font-semibold text-gray-700">
                {t("No matching donors found for this filter.", "এই ফিল্টারের জন্য কোনো রক্তদাতা পাওয়া যায়নি।")}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup("All");
                  setSelectedComponent("All");
                  setSearch("");
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition cursor-pointer"
              >
                {t("Show All Donors", "সকল রক্তদাতা দেখুন")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredDonors.map((donor) => (
                <div
                  key={donor.id}
                  className="bg-gray-50/50 border border-[#E7EFEB] rounded-2xl p-3.5 space-y-2.5 hover:border-rose-300 hover:bg-white transition flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-sm text-[#172D2A] truncate">{donor.name}</h4>
                      <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin size={11} className="text-rose-500 shrink-0" aria-hidden="true" />
                        <span className="truncate">{donor.location} ({t(donor.distance)})</span>
                      </p>
                    </div>

                    <span className="w-9 h-9 rounded-xl bg-rose-600 text-white font-black text-xs flex items-center justify-center shadow-xs shrink-0">
                      {donor.bloodGroup}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        donor.availableStatus === "Available Now"
                          ? "text-emerald-700 bg-emerald-50 border border-emerald-100"
                          : "text-amber-700 bg-amber-50 border border-amber-100"
                      }`}
                    >
                      ● {donor.availableStatus === "Available Now" ? t("Available Now", "এখনই উপলব্ধ") : donor.availableStatus === "On Standby" ? t("On Standby", "প্রস্তুত আছেন") : t("Unavailable", "অনুপলব্ধ")}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedDonor(donor)}
                        className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 font-bold text-xs transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye size={12} aria-hidden="true" />
                        <span>{t("Details", "বিস্তারিত")}</span>
                      </button>

                      <a
                        href={`tel:${donor.phone}`}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition inline-flex items-center gap-1.5 shadow-xs shrink-0"
                      >
                        <PhoneCall size={12} aria-hidden="true" />
                        <span>{t("Call Donor", "কল করুন")}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT DIV: 24/7 CENTRAL HOSPITAL BLOOD BANK HUBS */}
        <div className="xl:col-span-5 bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-3.5 min-w-0 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <Building2 size={17} className="text-[#087F68] shrink-0" aria-hidden="true" />
              <h3 className="font-extrabold text-sm sm:text-[15px] text-[#172D2A] leading-snug">
                {t("Central Hospital Blood Banks & Apheresis Centers", "কেন্দ্রীয় হাসপাতাল ব্লাড ব্যাংক ও অ্যাফেরেসিস কেন্দ্র")}
              </h3>
            </div>
            <span className="text-xs font-bold bg-emerald-50 text-[#087F68] border border-emerald-100 px-2.5 py-0.5 rounded-full shrink-0">
              {BLOOD_BANKS.length}
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-3">
            {BLOOD_BANKS.map((bb, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-gray-50/70 border border-gray-200/80 hover:border-[#087F68]/40 hover:bg-white transition space-y-2.5 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-extrabold text-sm text-[#172D2A] leading-snug">{bb.name}</h5>
                    <span className="text-[11px] font-semibold text-gray-500 shrink-0">{bb.location}</span>
                  </div>
                  <p className="text-[11px] text-[#087F68] font-semibold">✓ {t(bb.services)}</p>
                </div>

                <div className="pt-2 border-t border-gray-100 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {Object.entries(bb.stock).map(([grp, qty]) => (
                      <span
                        key={grp}
                        className="px-2 py-0.5 rounded-md bg-white border border-gray-200 font-bold text-[10px] text-gray-700"
                      >
                        {grp}: <b className="text-rose-600">{qty}</b>
                      </span>
                    ))}
                  </div>

                  <a
                    href={`tel:${bb.hotline}`}
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <PhoneCall size={12} aria-hidden="true" />
                    <span>{t("Hotline:", "হটলাইন:")} {bb.hotline}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. MODAL: URGENT BLOOD REQUEST BROADCAST */}
      <AnimatePresence>
        {isRequestModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-100 space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Droplets size={20} className="text-rose-600" />
                  <h3 className="font-extrabold text-lg text-[#172D2A]">
                    {t("Broadcast Emergency Blood Call", "জরুরি রক্তের কল সম্প্রচার করুন")}
                  </h3>
                </div>
                <button
                  onClick={() => setIsRequestModalOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleBroadcast} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">
                      {t("Required Blood Group:", "প্রয়োজনীয় রক্তের গ্রুপ:")}
                    </label>
                    <select className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 font-bold text-rose-600 outline-none">
                      <option value="O+">O Positive (O+)</option>
                      <option value="O-">O Negative (O-) [{t("Urgent", "জরুরি")}]</option>
                      <option value="A+">A Positive (A+)</option>
                      <option value="A-">A Negative (A-)</option>
                      <option value="B+">B Positive (B+)</option>
                      <option value="B-">B Negative (B-)</option>
                      <option value="AB+">AB Positive (AB+)</option>
                      <option value="AB-">AB Negative (AB-)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">
                      {t("Quantity Needed (Bags):", "প্রয়োজনীয় পরিমাণ (ব্যাগ):")}
                    </label>
                    <select className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 font-bold outline-none">
                      <option value="1">{isBn ? "১ ব্যাগ (450 mL)" : "1 Bag (450 mL)"}</option>
                      <option value="2">{isBn ? "২ ব্যাগ (900 mL)" : "2 Bags (900 mL)"}</option>
                      <option value="3">{isBn ? "৩ ব্যাগ (ট্রমা/সার্জারি)" : "3 Bags (Trauma/Surgery)"}</option>
                      <option value="4">{isBn ? "৪+ ব্যাগ (অতি জরুরি)" : "4+ Bags (Critical Emergency)"}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">
                    {t("Patient Hospital & Bed Location:", "রোগীর হাসপাতাল ও শয্যা অবস্থান:")}
                  </label>
                  <input
                    type="text"
                    defaultValue="Dhaka Medical College Hospital, Bed 14, ICU Ward"
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-rose-500 font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">
                    {t("Contact Phone Number:", "যোগাযোগের ফোন নম্বর:")}
                  </label>
                  <input
                    type="tel"
                    defaultValue="+880 1711-234567"
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-rose-500 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">
                    {t("Clinical Reason:", "চিকিৎসাগত কারণ:")}
                  </label>
                  <input
                    type="text"
                    defaultValue="Emergency coronary bypass surgery / scheduled tomorrow 8 AM"
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-rose-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIsRequestModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 cursor-pointer"
                  >
                    {t("Cancel", "বাতিল")}
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition cursor-pointer shadow-xs"
                  >
                    {t("Send Emergency Broadcast", "জরুরি সম্প্রচার পাঠান")}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. NATIVE MODAL DIALOG: VOLUNTEER DONOR DETAILS */}
      <dialog
        ref={detailsDialogRef}
        aria-labelledby="donor-details-title"
        {...({ closedby: "any" } as Record<string, unknown>)}
        className="m-auto w-[min(92vw,420px)] max-h-[88vh] rounded-3xl bg-white p-0 shadow-2xl border border-[#E7EFEB] overflow-hidden text-left"
      >
        {selectedDonor && (
          <div className="flex flex-col">
            <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3 bg-rose-50/60">
              <div className="flex items-start gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-rose-600 text-white font-black text-sm flex items-center justify-center shadow-xs shrink-0">
                  {selectedDonor.bloodGroup}
                </span>
                <div className="min-w-0">
                  <h1 id="donor-details-title" className="font-extrabold text-base text-[#172D2A] truncate">
                    {selectedDonor.name}
                  </h1>
                  <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-rose-500 shrink-0" aria-hidden="true" />
                    <span className="truncate">{selectedDonor.location} ({t(selectedDonor.distance)})</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => detailsDialogRef.current?.close()}
                aria-label={t("Close details", "বিস্তারিত বন্ধ করুন")}
                className="p-1.5 rounded-xl bg-white hover:bg-gray-100 text-gray-500 hover:text-gray-800 border border-gray-200 cursor-pointer shrink-0"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <dl className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-600 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-gray-400 font-medium">{t("Component:", "উপাদান:")}</dt>
                  <dd className="font-bold text-[#087F68]">{selectedDonor.componentType}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <dt className="text-gray-400 font-medium">{t("Donations:", "মোট রক্তদান:")}</dt>
                  <dd className="font-bold text-gray-800">{selectedDonor.donationsCount} {t("Times", "বার")}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <dt className="text-gray-400 font-medium">{t("Last Donated:", "সর্বশেষ দান:")}</dt>
                  <dd className="font-bold text-emerald-600">
                    {t(selectedDonor.lastDonated)} ({t(selectedDonor.eligible ? "Eligible" : "Ineligible", selectedDonor.eligible ? "যোগ্য" : "যোগ্য নয়")})
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <dt className="text-gray-400 font-medium">{t("Phone:", "ফোন:")}</dt>
                  <dd className="font-bold text-gray-800">{selectedDonor.phone}</dd>
                </div>
              </dl>
            </div>

            <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-end gap-2 bg-white">
              <button
                type="button"
                onClick={() => detailsDialogRef.current?.close()}
                className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-bold text-xs hover:bg-gray-50 cursor-pointer"
              >
                {t("Close", "বন্ধ করুন")}
              </button>
              <a
                href={`tel:${selectedDonor.phone}`}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition inline-flex items-center gap-1.5 shadow-xs"
              >
                <PhoneCall size={13} aria-hidden="true" />
                <span>{t("Call Donor", "কল করুন")}</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
