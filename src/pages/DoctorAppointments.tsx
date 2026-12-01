import { useState } from "react";
import DoctorAppointmentsAnimation from "../components/DoctorAppointmentsAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  Search,
  PhoneCall
} from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  phone: string;
  slot: string;
  type: "In-Person OPD" | "Tele-Consult" | "Emergency Follow-up";
  status: "Confirmed" | "Waiting" | "Completed" | "Cancelled";
  triage: "Red" | "Yellow" | "Green";
  notes: string;
}

const APPOINTMENTS: Appointment[] = [
  {
    id: "apt-101",
    patientName: "Mahin Rahman",
    age: 24,
    gender: "Male",
    phone: "+880 1711-234567",
    slot: "10:30 AM",
    type: "In-Person OPD",
    status: "Waiting",
    triage: "Yellow",
    notes: "Post-exercise chest discomfort review. Lipid panel attached."
  },
  {
    id: "apt-102",
    patientName: "Khadija Begum",
    age: 58,
    gender: "Female",
    phone: "+880 1819-987654",
    slot: "10:45 AM",
    type: "Emergency Follow-up",
    status: "Waiting",
    triage: "Red",
    notes: "Sudden orthopnea and ankle edema. Needs urgent ECG review."
  },
  {
    id: "apt-103",
    patientName: "Kamrul Islam",
    age: 39,
    gender: "Male",
    phone: "+880 1912-345678",
    slot: "11:00 AM",
    type: "In-Person OPD",
    status: "Confirmed",
    triage: "Green",
    notes: "Hypertension 3-month review. Telmisartan 40mg adjustment."
  },
  {
    id: "apt-104",
    patientName: "Nasima Akhtar",
    age: 46,
    gender: "Female",
    phone: "+880 1610-876543",
    slot: "11:15 AM",
    type: "Tele-Consult",
    status: "Confirmed",
    triage: "Yellow",
    notes: "Stress-induced sinus tachycardia. TSH test review."
  },
  {
    id: "apt-105",
    patientName: "Tariqul Alam",
    age: 62,
    gender: "Male",
    phone: "+880 1515-112233",
    slot: "09:30 AM",
    type: "In-Person OPD",
    status: "Completed",
    triage: "Green",
    notes: "Post-CABG 6-month routine evaluation. Cleared for light walking."
  }
];

export default function DoctorAppointments() {
  const { t } = useLanguage();
  const [filterType, setFilterType] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = APPOINTMENTS.filter((apt) => {
    const matchType = filterType === "All" || apt.status === filterType;
    const matchSearch =
      apt.patientName.toLowerCase().includes(search.toLowerCase()) ||
      apt.phone.includes(search) ||
      apt.notes.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* 0. Top Animated Appointments & Triage Banner */}
      <DoctorAppointmentsAnimation />

      {/* Header */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
              {t("Patient Appointments & Clinical Schedule")}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              {t("Manage daily out-patient bookings, tele-consultations, and emergency hospital triage.")}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-[#087F68] border border-emerald-200">
              {t("5 Appointments Scheduled", "৫টি নির্ধারিত অ্যাপয়েন্টমেন্ট")}
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-gray-100">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search patient, phone, symptoms...", "রোগী, ফোন বা উপসর্গ খুঁজুন...")}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#087F68]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold">
            {["All", "Waiting", "Confirmed", "Completed"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterType(st)}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
                  filterType === st
                    ? "bg-[#087F68] text-white shadow-xs"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {t(st)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Appointment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((apt) => (
          <div
            key={apt.id}
            className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3 hover:border-[#087F68]/40 transition"
          >
            <div className="flex items-start justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">{apt.patientName}</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                    {apt.age}{t("y", " বছর")}, {t(apt.gender)}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5">{t(apt.type)} • {apt.slot}</p>
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    apt.triage === "Red"
                      ? "bg-rose-100 text-rose-700"
                      : apt.triage === "Yellow"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {t("Triage", "ট্রায়াজ")} {apt.triage === "Red" ? t("Red", "লাল") : apt.triage === "Yellow" ? t("Yellow", "হলুদ") : t("Green", "সবুজ")}
                </span>

                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    apt.status === "Waiting"
                      ? "bg-[#DFF5EE] text-[#087F68]"
                      : apt.status === "Completed"
                      ? "bg-gray-100 text-gray-500"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  {t(apt.status)}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              <b>{t("Clinical Note:", "ক্লিনিক্যাল নোট:")}</b> {t(apt.notes)}
            </p>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="text-gray-400 flex items-center gap-1">
                <PhoneCall size={12} />
                <span>{apt.phone}</span>
              </span>

              <button className="px-3 py-1 rounded-lg bg-[#087F68] hover:bg-[#066855] text-white font-bold text-[11px] transition cursor-pointer">
                {t("Start Consultation", "পরামর্শ শুরু করুন")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
