import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Droplets,
  PhoneCall,
  MapPin,
  CheckCircle2,
  Search,
  Send,
  Building2,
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
  const [broadcastToast, setBroadcastToast] = useState<string | null>(null);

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
    <div className="space-y-6">
      {/* 1. TOP ANIMATED BLOOD PUMPING BANNER */}
      <BloodPumpingAnimation />

      {/* 2. HEADER & EMERGENCY BROADCAST BUTTON */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
            {t("Donor Matching & Blood Bank Tracker", "রক্তদাতা অনুসন্ধান ও ব্লাড ব্যাংক")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl">
            {t("Filter certified volunteer donors and check live blood bag inventories across Dhaka hospitals.", "ঢাকার হাসপাতালগুলোর সনদপ্রাপ্ত রক্তদাতা ও লাইভ রক্তের মজুত যাচাই করুন।")}
          </p>
        </div>

        <button
          onClick={() => setIsRequestModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-xs self-start md:self-auto"
        >
          <Send size={16} />
          <span>{t("Broadcast Urgent Blood Request", "জরুরি রক্তের অনুরোধ পাঠান")}</span>
        </button>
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

      {/* 3. PATIENT BLOOD REQUIREMENT SELECTOR (Blood Group Pills) */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <Droplets size={16} className="text-rose-600" />
            <h4 className="font-extrabold text-sm text-[#172D2A]">
              {t("Select Patient's Required Blood Group:", "রোগীর প্রয়োজনীয় রক্তের গ্রুপ নির্বাচন করুন:")}
            </h4>
          </div>
          <span className="text-xs text-gray-400 font-semibold">
            {t("Matched Donors:", "মিলে যাওয়া রক্তদাতা:")} {filteredDonors.length} {t("Found", "জন পাওয়া গেছে")}
          </span>
        </div>

        {/* Group Selector Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
          {["All", "O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((grp) => (
            <button
              key={grp}
              onClick={() => setSelectedGroup(grp)}
              className={`px-4 py-2 rounded-xl transition cursor-pointer font-black ${
                selectedGroup === grp
                  ? "bg-rose-600 text-white shadow-xs scale-105"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {grp === "All" ? t("All", "সব") : grp}
            </button>
          ))}
        </div>

        {/* Component & Search Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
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
                onClick={() => setSelectedComponent(comp.id)}
                className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap cursor-pointer ${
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
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search donor name, area (Dhanmondi, Shahbagh)...", "রক্তদাতার নাম বা এলাকা খুঁজুন (ধানমন্ডি, শাহবাগ)...")}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-rose-500"
            />
          </div>
        </div>
      </div>

      {/* 4. MATCHED VOLUNTEER DONORS GRID */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-base text-[#172D2A] px-1">
          {t("Verified Nearby Volunteer Donors", "নিকটস্থ যাচাইকৃত স্বেচ্ছাসেবী রক্তদাতা")} ({filteredDonors.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDonors.map((donor) => (
            <div
              key={donor.id}
              className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3 hover:border-rose-300 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">{donor.name}</h4>
                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                      <MapPin size={11} className="text-rose-500 shrink-0" />
                      <span>{donor.location} ({t(donor.distance)})</span>
                    </p>
                  </div>

                  <span className="w-10 h-10 rounded-xl bg-rose-600 text-white font-black text-sm flex items-center justify-center shadow-xs">
                    {donor.bloodGroup}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-[11px] text-gray-600 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t("Component:", "উপাদান:")}</span>
                    <span className="font-bold text-[#087F68]">{donor.componentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t("Total Donations:", "মোট রক্তদান:")}</span>
                    <span className="font-bold text-gray-800">{donor.donationsCount} {t("Times", "বার")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t("Last Donated:", "সর্বশেষ দান:")}</span>
                    <span className="font-bold text-emerald-600">{t(donor.lastDonated)} ({t("Eligible", "যোগ্য")})</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  ● {donor.availableStatus === "Available Now" ? t("Available Now", "এখনই উপলব্ধ") : donor.availableStatus === "On Standby" ? t("On Standby", "প্রস্তুত আছেন") : t("Unavailable", "অনুপলব্ধ")}
                </span>

                <a
                  href={`tel:${donor.phone}`}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition flex items-center gap-1.5 shadow-xs"
                >
                  <PhoneCall size={13} />
                  <span>{t("Call Donor", "দাতাকে কল করুন")}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. 24/7 BLOOD BANK STORAGE HUBS IN DHAKA */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Building2 size={18} className="text-[#087F68]" />
          <h3 className="font-extrabold text-base text-[#172D2A]">
            {t("Central Hospital Blood Banks & Apheresis Centers", "কেন্দ্রীয় হাসপাতাল ব্লাড ব্যাংক ও অ্যাফেরেসিস কেন্দ্র")}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BLOOD_BANKS.map((bb, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3 flex flex-col justify-between text-xs"
            >
              <div className="space-y-1.5">
                <h5 className="font-extrabold text-sm text-[#172D2A] leading-tight">{bb.name}</h5>
                <p className="text-[11px] text-gray-500">{bb.location}</p>
                <p className="text-[11px] text-[#087F68] font-bold">✓ {t(bb.services)}</p>
              </div>

              <div className="pt-2 border-t border-gray-200 space-y-2">
                <span className="font-bold text-[10px] text-gray-400 uppercase block">
                  {t("Available Stock (Bags):", "উপলব্ধ মজুত (ব্যাগ):")}
                </span>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(bb.stock).map(([grp, qty]) => (
                    <span
                      key={grp}
                      className="px-2 py-0.5 rounded bg-white border border-gray-200 font-bold text-[10px] text-gray-700"
                    >
                      {grp}: <b className="text-rose-600">{qty}</b>
                    </span>
                  ))}
                </div>

                <a
                  href={`tel:${bb.hotline}`}
                  className="w-full py-1.5 rounded-lg bg-gray-900 text-white text-[11px] font-bold flex items-center justify-center gap-1 mt-2"
                >
                  <PhoneCall size={12} />
                  <span>{t("Hotline:", "হটলাইন:")} {bb.hotline}</span>
                </a>
              </div>
            </div>
          ))}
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
    </div>
  );
}
