import { useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Star,
  Stethoscope,
  Trash2
} from "lucide-react";
import CheckupBookingAnimation from "../components/CheckupBookingAnimation";
import PatientSortBar, { type PatientSortKey } from "../components/PatientSortBar";
import { useLanguage } from "../context/LanguageContext";

type DiseaseCategory =
  | "All"
  | "Heart & Chest Pain"
  | "Fever & Infection"
  | "Diabetes & Thyroid"
  | "Bones & Joints"
  | "Child & Pediatric"
  | "Skin & Allergy";

interface CheckupDoctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  hospital: string;
  diseaseCategory: Exclude<DiseaseCategory, "All">;
  diseases: string[];
  fee: number;
  followUpFee: number;
  slots: string[];
  rating: number;
  distanceKm: number;
  experienceYears: number;
}

interface ConfirmedBooking {
  id: string;
  doctorName: string;
  hospital: string;
  disease: string;
  date: string;
  slot: string;
  patientName: string;
  phone: string;
  fee: number;
}

const CHECKUP_DOCTORS: CheckupDoctor[] = [
  {
    id: "doc-1",
    name: "Prof. Dr. M. A. Hasan",
    specialty: "Senior Cardiologist",
    qualification: "MBBS, MD (Cardiology), FACC",
    hospital: "BSMMU (PG Hospital)",
    diseaseCategory: "Heart & Chest Pain",
    diseases: ["Chest Pain", "Hypertension", "Arrhythmia", "Heart Palpitations"],
    fee: 1000,
    followUpFee: 600,
    slots: ["Today · 4:30 PM", "Today · 6:30 PM", "Tomorrow · 10:30 AM", "Tomorrow · 5:00 PM"],
    rating: 4.9,
    distanceKm: 1.2,
    experienceYears: 18,
  },
  {
    id: "doc-2",
    name: "Dr. Ayesha Rahman",
    specialty: "Internal Medicine Specialist",
    qualification: "MBBS, FCPS (Medicine)",
    hospital: "Dhaka Medical College Hospital",
    diseaseCategory: "Fever & Infection",
    diseases: ["Dengue & Viral Fever", "Typhoid", "Respiratory Infection", "Migraine"],
    fee: 700,
    followUpFee: 400,
    slots: ["Today · 3:30 PM", "Today · 7:00 PM", "Tomorrow · 11:00 AM", "Tomorrow · 4:00 PM"],
    rating: 4.8,
    distanceKm: 2.4,
    experienceYears: 12,
  },
  {
    id: "doc-3",
    name: "Dr. Farhana Yasmin",
    specialty: "Endocrinologist & Diabetologist",
    qualification: "MBBS, DEM, MD (Endocrinology)",
    hospital: "Square Hospital",
    diseaseCategory: "Diabetes & Thyroid",
    diseases: ["Type 2 Diabetes", "Hypothyroidism", "PCOS & Hormonal", "Insulin Resistance"],
    fee: 1500,
    followUpFee: 900,
    slots: ["Today · 5:00 PM", "Tomorrow · 10:00 AM", "Tomorrow · 12:30 PM", "Tomorrow · 6:00 PM"],
    rating: 4.8,
    distanceKm: 4.1,
    experienceYears: 11,
  },
  {
    id: "doc-4",
    name: "Dr. Tanvir Ahmed",
    specialty: "Orthopedic & Spine Surgeon",
    qualification: "MBBS, MS (Ortho)",
    hospital: "Evercare Hospital",
    diseaseCategory: "Bones & Joints",
    diseases: ["Back & Spine Pain", "Arthritis", "Sports Ligament Injury", "Fracture Follow-up"],
    fee: 1800,
    followUpFee: 1000,
    slots: ["Today · 6:00 PM", "Tomorrow · 9:30 AM", "Tomorrow · 3:00 PM"],
    rating: 4.9,
    distanceKm: 7.8,
    experienceYears: 15,
  },
  {
    id: "doc-5",
    name: "Dr. Kazi Rafiqul Islam",
    specialty: "Child & Neonatal Specialist",
    qualification: "MBBS, DCH, FCPS (Pediatrics)",
    hospital: "Dhaka Medical College Hospital",
    diseaseCategory: "Child & Pediatric",
    diseases: ["Child Fever & Cold", "Pediatric Asthma", "Growth Checkup", "Vaccination Review"],
    fee: 600,
    followUpFee: 350,
    slots: ["Today · 4:00 PM", "Today · 5:30 PM", "Tomorrow · 10:00 AM", "Tomorrow · 4:30 PM"],
    rating: 4.7,
    distanceKm: 2.4,
    experienceYears: 10,
  },
  {
    id: "doc-6",
    name: "Dr. Nusrat Jahan",
    specialty: "Dermatologist & Allergist",
    qualification: "MBBS, DDV (DU)",
    hospital: "Square Hospital",
    diseaseCategory: "Skin & Allergy",
    diseases: ["Eczema & Rashes", "Chronic Urticaria", "Fungal Infection", "Acne & Scalp"],
    fee: 1200,
    followUpFee: 700,
    slots: ["Today · 5:15 PM", "Tomorrow · 11:30 AM", "Tomorrow · 6:15 PM"],
    rating: 4.8,
    distanceKm: 4.1,
    experienceYears: 9,
  },
];

const DISEASE_CATEGORIES: DiseaseCategory[] = [
  "All",
  "Heart & Chest Pain",
  "Fever & Infection",
  "Diabetes & Thyroid",
  "Bones & Joints",
  "Child & Pediatric",
  "Skin & Allergy",
];

const HOSPITALS = [
  "All Hospitals",
  "BSMMU (PG Hospital)",
  "Dhaka Medical College Hospital",
  "Square Hospital",
  "Evercare Hospital",
];

function getTodayIso(): string {
  return new Date().toISOString().split("T")[0];
}

export default function PatientCheckup() {
  const { t } = useLanguage();
  const [selectedDiseaseCategory, setSelectedDiseaseCategory] = useState<DiseaseCategory>("All");
  const [selectedHospital, setSelectedHospital] = useState<string>("All Hospitals");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<PatientSortKey>("price-asc");

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHECKUP_DOCTORS.filter((doc) => {
      if (selectedDiseaseCategory !== "All" && doc.diseaseCategory !== selectedDiseaseCategory) return false;
      if (selectedHospital !== "All Hospitals" && doc.hospital !== selectedHospital) return false;
      if (q) {
        const hay = `${doc.name} ${doc.specialty} ${doc.hospital} ${doc.diseases.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-desc") return b.fee - a.fee;
      if (sortBy === "distance") return a.distanceKm - b.distanceKm;
      if (sortBy === "rating") return b.rating - a.rating || a.fee - b.fee;
      return a.fee - b.fee;
    });
  }, [searchQuery, selectedDiseaseCategory, selectedHospital, sortBy]);

  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(CHECKUP_DOCTORS[0].id);
  const selectedDoctor = useMemo(
    () =>
      filteredDoctors.find((d) => d.id === selectedDoctorId) ??
      filteredDoctors[0] ??
      CHECKUP_DOCTORS.find((d) => d.id === selectedDoctorId) ??
      CHECKUP_DOCTORS[0],
    [filteredDoctors, selectedDoctorId]
  );

  const [selectedDisease, setSelectedDisease] = useState<string>(CHECKUP_DOCTORS[0].diseases[0]);
  const [customSymptoms, setCustomSymptoms] = useState("");
  const [visitDate, setVisitDate] = useState<string>(getTodayIso());
  const [selectedSlot, setSelectedSlot] = useState<string>(CHECKUP_DOCTORS[0].slots[0]);
  const [patientName, setPatientName] = useState("Mahin");
  const [patientPhone, setPatientPhone] = useState("+880 1711-000123");
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([]);
  const [bookingStatusMessage, setBookingStatusMessage] = useState<string | null>(null);

  const handleSelectDoctor = (doc: CheckupDoctor) => {
    setSelectedDoctorId(doc.id);
    setSelectedDisease(doc.diseases[0]);
    setSelectedSlot(doc.slots[0]);
  };

  const activeDisease =
    selectedDoctor.diseases.includes(selectedDisease) || selectedDisease === "Other Symptoms"
      ? selectedDisease
      : selectedDoctor.diseases[0];

  const activeSlot = selectedDoctor.slots.includes(selectedSlot) ? selectedSlot : selectedDoctor.slots[0];

  const handleBookCheckup = (e: React.FormEvent) => {
    e.preventDefault();
    const diseaseText =
      activeDisease === "Other Symptoms" && customSymptoms.trim()
        ? customSymptoms.trim()
        : activeDisease;

    const newBooking: ConfirmedBooking = {
      id: `CHK-${Math.floor(1000 + Math.random() * 9000)}`,
      doctorName: selectedDoctor.name,
      hospital: selectedDoctor.hospital,
      disease: diseaseText,
      date: visitDate,
      slot: activeSlot,
      patientName: patientName.trim() || "Patient",
      phone: patientPhone.trim(),
      fee: selectedDoctor.fee,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setBookingStatusMessage(
      `${t("Checkup confirmed with", "চেকআপ নিশ্চিত হয়েছে:")} ${selectedDoctor.name} (${selectedDoctor.hospital}) — ৳ ${selectedDoctor.fee.toLocaleString()}`
    );
    setTimeout(() => setBookingStatusMessage(null), 5000);
  };

  return (
    <div className="space-y-4">
      {/* 1. Top Animated Checkup Banner */}
      <CheckupBookingAnimation />

      {/* Live Booking Confirmation Toast */}
      {bookingStatusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="p-3.5 rounded-2xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs"
        >
          <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
          <span>{bookingStatusMessage}</span>
        </div>
      )}

      {/* 2. Search & Disease / Hospital Filters */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-3 items-center">
          <search>
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={t("Search doctor, disease, or hospital", "ডাক্তার, রোগ বা হাসপাতাল খুঁজুন")}
                placeholder={t("Search disease, specialist doctor, or hospital...", "রোগ, বিশেষজ্ঞ ডাক্তার বা হাসপাতাল খুঁজুন...")}
                className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#087F68]"
              />
            </div>
          </search>

          <div
            role="group"
            aria-label={t("Hospital filter", "হাসপাতাল ফিল্টার")}
            className="flex flex-wrap items-center gap-1.5"
          >
            {HOSPITALS.map((hospital) => {
              const active = selectedHospital === hospital;
              return (
                <button
                  key={hospital}
                  type="button"
                  onClick={() => setSelectedHospital(hospital)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {hospital}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
          <div
            role="group"
            aria-label={t("Disease category filter", "রোগের ধরন ফিল্টার")}
            className="flex flex-wrap items-center gap-1.5"
          >
            {DISEASE_CATEGORIES.map((category) => {
              const active = selectedDiseaseCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedDiseaseCategory(category)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-[#F5FAF8] text-[#087F68] border border-[#D5EADB] hover:bg-emerald-50"
                  }`}
                >
                  {t(category)}
                </button>
              );
            })}
          </div>

          <PatientSortBar
            value={sortBy}
            onChange={setSortBy}
            options={["price-asc", "price-desc", "distance", "rating"]}
            ariaLabel="Doctor sort options"
          />
        </div>
      </div>

      {/* 3. Side-by-Side: Doctors & Fees (Left) + Direct Booking Panel (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT: Specialists List with Hospital & Cost */}
        <section className="xl:col-span-7 bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-base font-extrabold text-[#172D2A] flex items-center gap-2">
              <Stethoscope size={17} className="text-[#087F68]" aria-hidden="true" />
              <span>{t("Available Specialists & Consultation Fees", "উপলব্ধ বিশেষজ্ঞ ডাক্তার ও পরামর্শ ফি")}</span>
            </h2>
            <span className="text-xs font-bold bg-[#E5F5EF] text-[#087F68] px-2.5 py-0.5 rounded-full">
              {filteredDoctors.length}
            </span>
          </div>

          {filteredDoctors.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center space-y-2">
              <p className="text-sm font-semibold text-gray-700">
                {t("No doctors match the current disease or hospital filter.", "নির্বাচিত রোগ বা হাসপাতালের জন্য কোনো ডাক্তার পাওয়া যায়নি।")}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDiseaseCategory("All");
                  setSelectedHospital("All Hospitals");
                  setSearchQuery("");
                }}
                className="px-3 py-1.5 rounded-lg bg-[#087F68] hover:bg-[#066553] text-white text-xs font-semibold transition cursor-pointer"
              >
                {t("Reset Filters", "ফিল্টার রিসেট করুন")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredDoctors.map((doc) => {
                const isSelected = selectedDoctor.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    className={`rounded-xl border p-3.5 transition flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? "border-[#087F68] bg-[#F5FAF8] ring-2 ring-[#087F68]/20"
                        : "border-[#EEF2F0] bg-white hover:border-[#087F68]/40"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-bold text-sm text-[#172D2A] truncate">{doc.name}</h3>
                          <p className="text-xs font-semibold text-[#087F68]">{doc.specialty}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">{doc.qualification}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[#087F68] font-extrabold text-xs">
                            ৳ {doc.fee.toLocaleString()}
                          </span>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            {t("Follow-up:", "ফলো-আপ:")} ৳ {doc.followUpFee}
                          </p>
                        </div>
                      </div>

                      <div className="text-xs text-gray-600 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <Building2 size={13} className="text-[#087F68] shrink-0" aria-hidden="true" />
                          <span className="font-medium truncate">{doc.hospital}</span>
                        </span>
                        <span className="inline-flex items-center gap-2 text-[11px] shrink-0">
                          <span className="inline-flex items-center gap-0.5 text-gray-500 font-medium">
                            <MapPin size={11} className="text-[#087F68]" aria-hidden="true" />
                            {doc.distanceKm.toFixed(1)} km
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-amber-600 font-bold">
                            <Star size={11} className="fill-amber-500 text-amber-500" aria-hidden="true" />
                            {doc.rating}
                          </span>
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {doc.diseases.map((disease) => (
                          <span
                            key={disease}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-700"
                          >
                            {disease}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-gray-500 flex items-center gap-1">
                        <Clock size={12} className="text-[#087F68]" aria-hidden="true" />
                        {doc.slots[0]}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectDoctor(doc)}
                        aria-pressed={isSelected}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          isSelected
                            ? "bg-[#087F68] text-white"
                            : "bg-[#E5F5EF] hover:bg-[#087F68] text-[#087F68] hover:text-white"
                        }`}
                      >
                        {isSelected ? t("Selected", "নির্বাচিত") : t("Select Doctor", "ডাক্তার বাছুন")}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* RIGHT: Direct Booking & Cost Breakdown Form */}
        <section className="xl:col-span-5 bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h2 id="checkup-booking-heading" className="text-base font-extrabold text-[#172D2A]">
              {t("Book Checkup Appointment", "চেকআপ অ্যাপয়েন্টমেন্ট বুক করুন")}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {selectedDoctor.name} · {selectedDoctor.hospital}
            </p>
          </div>

          {/* Transparent Fee Summary Box */}
          <div className="p-3.5 rounded-xl bg-[#F5FAF8] border border-[#D5EAE2] space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>{t("Doctor Consultation Fee", "ডাক্তারের পরামর্শ ফি")}</span>
              <span className="font-bold text-gray-900">৳ {selectedDoctor.fee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>{t("Hospital Checkup Booking Charge", "হাসপাতাল বুকিং চার্জ")}</span>
              <span className="font-bold text-[#087F68]">{t("Free (৳ 0)", "ফ্রি (৳ ০)")}</span>
            </div>
            <div className="pt-1.5 border-t border-[#D5EAE2] flex justify-between text-sm font-extrabold text-[#172D2A]">
              <span>{t("Total Payable at Visit", "মোট প্রদেয় ফি")}</span>
              <span className="text-[#087F68]">৳ {selectedDoctor.fee.toLocaleString()}</span>
            </div>
          </div>

          <form
            aria-labelledby="checkup-booking-heading"
            onSubmit={handleBookCheckup}
            className="space-y-3 text-xs"
          >
            <div>
              <label htmlFor="checkup-disease" className="block font-bold text-gray-700 mb-1">
                {t("Disease / Checkup Reason", "রোগ / চেকআপের কারণ")} <span aria-hidden="true">*</span>
              </label>
              <select
                id="checkup-disease"
                name="disease"
                value={activeDisease}
                onChange={(e) => setSelectedDisease(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-sm font-semibold text-gray-800 outline-none focus:border-[#087F68]"
              >
                {selectedDoctor.diseases.map((disease) => (
                  <option key={disease} value={disease}>
                    {disease}
                  </option>
                ))}
                <option value="Other Symptoms">{t("Other Symptoms", "অন্যান্য উপসর্গ")}</option>
              </select>
            </div>

            {activeDisease === "Other Symptoms" && (
              <div>
                <label htmlFor="checkup-symptoms" className="block font-bold text-gray-700 mb-1">
                  {t("Describe Your Symptoms", "উপসর্গ লিখুন")}
                </label>
                <textarea
                  id="checkup-symptoms"
                  name="customSymptoms"
                  rows={2}
                  value={customSymptoms}
                  onChange={(e) => setCustomSymptoms(e.target.value)}
                  placeholder={t("Briefly note fever duration, pain area, etc.", "জ্বরের সময়কাল বা ব্যথার বিবরণ লিখুন...")}
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>
            )}

            <div>
              <label htmlFor="checkup-date" className="block font-bold text-gray-700 mb-1">
                {t("Preferred Date", "পছন্দের তারিখ")} <span aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" aria-hidden="true" />
                <input
                  id="checkup-date"
                  name="visitDate"
                  type="date"
                  min={getTodayIso()}
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>
            </div>

            <fieldset className="space-y-1.5">
              <legend className="font-bold text-gray-700">
                {t("Available Time Slot", "উপলব্ধ সময়")} <span aria-hidden="true">*</span>
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {selectedDoctor.slots.map((slot) => (
                  <label
                    key={slot}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border cursor-pointer transition text-xs font-semibold ${
                      activeSlot === slot
                        ? "border-[#087F68] bg-[#E5F5EF] text-[#087F68]"
                        : "border-[#E7EFEB] bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <input
                      type="radio"
                      name="timeSlot"
                      value={slot}
                      checked={activeSlot === slot}
                      onChange={() => setSelectedSlot(slot)}
                      className="accent-[#087F68]"
                    />
                    <span className="truncate">{slot}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="checkup-patient-name" className="block font-bold text-gray-700 mb-1">
                  {t("Patient Name", "রোগীর নাম")} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkup-patient-name"
                  name="patientName"
                  type="text"
                  autoComplete="name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>

              <div>
                <label htmlFor="checkup-patient-phone" className="block font-bold text-gray-700 mb-1">
                  {t("Contact Number", "মোবাইল নম্বর")} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkup-patient-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#087F68] hover:bg-[#066553] text-white font-bold text-sm transition shadow-xs cursor-pointer"
            >
              {t("Confirm Booking", "বুকিং নিশ্চিত করুন")} · ৳ {selectedDoctor.fee.toLocaleString()}
            </button>
          </form>

          {/* Booked Checkups Summary */}
          {bookings.length > 0 && (
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <h3 className="font-bold text-xs text-gray-700">
                {t("Your Booked Checkups", "আপনার বুককৃত চেকআপ")} ({bookings.length})
              </h3>
              <div className="space-y-2">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-[#172D2A] truncate">
                        {b.doctorName} · <span className="text-[#087F68]">৳ {b.fee.toLocaleString()}</span>
                      </p>
                      <p className="text-[11px] text-gray-500 truncate">
                        {b.hospital} · {b.disease} · {b.date} ({b.slot})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookings((prev) => prev.filter((item) => item.id !== b.id))}
                      aria-label={`${t("Cancel booking", "বুকিং বাতিল করুন")} ${b.id}`}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
