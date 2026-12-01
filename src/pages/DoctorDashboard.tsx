import { useState } from "react";
import { Link } from "react-router-dom";
import DoctorClinicalAnimation from "../components/DoctorClinicalAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  Users,
  Activity,
  FileText,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
  Stethoscope,
  ChevronRight,
  Pill,
  ArrowUpRight
} from "lucide-react";

interface PatientQueueItem {
  id: string;
  name: string;
  age: number;
  gender: string;
  token: string;
  chiefComplaint: string;
  triage: "Red" | "Yellow" | "Green";
  time: string;
  vitals: {
    bp: string;
    pulse: string;
    spo2: string;
  };
}

const PATIENT_QUEUE: PatientQueueItem[] = [
  {
    id: "p-01",
    name: "Mahin Rahman",
    age: 24,
    gender: "Male",
    token: "TK-04",
    chiefComplaint: "Mild retrosternal chest tightness after walking, fatigue",
    triage: "Yellow",
    time: "10:30 AM",
    vitals: { bp: "126/82 mmHg", pulse: "76 bpm", spo2: "99%" }
  },
  {
    id: "p-02",
    name: "Khadija Begum",
    age: 58,
    gender: "Female",
    token: "TK-05",
    chiefComplaint: "Sudden orthopnea, bilateral ankle swelling, known diabetic",
    triage: "Red",
    time: "10:45 AM",
    vitals: { bp: "155/95 mmHg", pulse: "98 bpm", spo2: "94%" }
  },
  {
    id: "p-03",
    name: "Kamrul Islam",
    age: 39,
    gender: "Male",
    token: "TK-06",
    chiefComplaint: "Follow-up after starting Telmisartan 40mg, BP review",
    triage: "Green",
    time: "11:00 AM",
    vitals: { bp: "122/78 mmHg", pulse: "72 bpm", spo2: "99%" }
  },
  {
    id: "p-04",
    name: "Nasima Akhtar",
    age: 46,
    gender: "Female",
    token: "TK-07",
    chiefComplaint: "Intermittent palpitations during stress, thyroid history",
    triage: "Yellow",
    time: "11:15 AM",
    vitals: { bp: "130/85 mmHg", pulse: "104 bpm", spo2: "98%" }
  }
];

export default function DoctorDashboard() {
  const { t } = useLanguage();
  const [activePatientIndex, setActivePatientIndex] = useState(0);
  const [consultCompleted, setConsultCompleted] = useState(false);

  const activePatient = PATIENT_QUEUE[activePatientIndex];

  return (
    <div className="space-y-7">
      {/* ---------------------------------------------------- */}
      {/* 1. WELCOME & CLINIC STATUS                           */}
      {/* ---------------------------------------------------- */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{t("Sunday, November 29, 2026")}</span>
            <span>•</span>
            <span className="text-[#087F68] font-bold">{t("Room 402, Outpatient Cardiology Wing")}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#172D2A] mt-1">
            {t("Welcome back, Dr. Ayesha Rahman")}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {t("OPD Live Queue: 4 patients waiting. Triage priority sorting is active.")}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Link
            to="/doctor/prescriptions"
            className="px-4 py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-xs"
          >
            <FileText size={15} />
            <span>{t("New E-Prescription")}</span>
          </Link>

          <Link
            to="/doctor/reviews"
            className="px-4 py-2.5 rounded-xl bg-white border border-[#E7EFEB] hover:bg-gray-50 text-gray-700 font-bold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-2xs"
          >
            <Star size={15} className="text-amber-500" />
            <span>{t("Rate Pharmacies / Suppliers")}</span>
          </Link>
        </div>
      </section>

      {/* Clinical Rounds & ECG Telemetry Corridor Animation */}
      <DoctorClinicalAnimation />

      {/* ---------------------------------------------------- */}
      {/* 2. STATS OVERVIEW CARDS                              */}
      {/* ---------------------------------------------------- */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Today's Patients")}</span>
            <Users size={18} className="text-blue-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#172D2A]">18</span>
            <span className="text-xs text-emerald-600 font-bold">{t("6 Done")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("12 remaining in queue")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Emergency Triage (Red)")}</span>
            <Activity size={18} className="text-rose-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-rose-600">2</span>
            <span className="text-xs text-rose-500 font-bold">{t("Urgent")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("1 orthopnea, 1 severe chest pain")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Pending Lab Reviews")}</span>
            <FileText size={18} className="text-purple-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#172D2A]">5</span>
            <span className="text-xs text-purple-600 font-bold">{t("AI Summarized")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("Lipid, Troponin, CBC")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Quality Trust Rating")}</span>
            <Star size={18} className="text-amber-500 fill-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#172D2A]">4.9</span>
            <span className="text-xs text-amber-600 font-bold">{t("Top 1%")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("215 patient reviews verified")}</p>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. ACTIVE CONSULTATION & LIVE WAITING QUEUE          */}
      {/* ---------------------------------------------------- */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Active Consultation Pod (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
                <Stethoscope size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#087F68]">{t("Active Consultation")}</span>
                <h3 className="text-lg font-black text-[#172D2A]">
                  {activePatient.name} ({activePatient.age}y, {t(activePatient.gender)})
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#DFF5EE] text-[#087F68]">
                {t("Token:")} {activePatient.token}
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                  activePatient.triage === "Red"
                    ? "bg-rose-100 text-rose-700 animate-pulse"
                    : activePatient.triage === "Yellow"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {t("Triage")} {activePatient.triage}
              </span>
            </div>
          </div>

          {/* Vitals Summary Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
              <span className="text-[10px] font-bold text-gray-400 block uppercase">{t("Blood Pressure")}</span>
              <span className="text-sm sm:text-base font-black text-gray-800">{activePatient.vitals.bp}</span>
            </div>
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
              <span className="text-[10px] font-bold text-gray-400 block uppercase">{t("Heart Rate")}</span>
              <span className="text-sm sm:text-base font-black text-gray-800">{activePatient.vitals.pulse}</span>
            </div>
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
              <span className="text-[10px] font-bold text-gray-400 block uppercase">{t("Blood Oxygen")}</span>
              <span className="text-sm sm:text-base font-black text-emerald-600">{activePatient.vitals.spo2}</span>
            </div>
          </div>

          {/* Chief Complaint */}
          <div className="p-4 rounded-xl bg-[#F7FAF9] border border-[#E1EFEA] space-y-1">
            <span className="text-xs font-bold text-[#087F68] uppercase tracking-wider block">{t("Chief Symptoms")}</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
              "{activePatient.chiefComplaint}"
            </p>
          </div>

          {/* Gemini Clinical Co-Pilot Overview */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-50/60 to-emerald-50/60 border border-teal-200/60 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#087F68]">
              <Sparkles size={14} />
              <span>{t("AI Clinical Diagnostic Summary (Gemini 2.5)")}</span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              {t("ECG shows regular sinus rhythm without acute ischemic changes. High-sensitivity Troponin-I returned <0.01 ng/mL. Recommend rule-out of non-cardiac chest discomfort (GERD / musculoskeletal) and exercise tolerance testing if symptoms recur.")}
            </p>
          </div>

          {/* Doctor Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <Link
                to="/doctor/prescriptions"
                className="px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition shadow-xs flex items-center gap-1.5"
              >
                <Pill size={14} />
                <span>{t("Issue Prescription")}</span>
              </Link>

              <button
                onClick={() => setConsultCompleted(true)}
                className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#087F68] border border-emerald-200 font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 size={14} />
                <span>{consultCompleted ? t("Completed ✓") : t("Mark Finished")}</span>
              </button>
            </div>

            <button
              onClick={() => {
                setActivePatientIndex((prev) => (prev + 1) % PATIENT_QUEUE.length);
                setConsultCompleted(false);
              }}
              className="text-xs font-bold text-gray-500 hover:text-gray-800 flex items-center gap-1 cursor-pointer"
            >
              <span>{t("Call Next Patient")}</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Live OPD Queue List (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#087F68]" />
              <h3 className="font-extrabold text-base text-[#172D2A]">{t("Today's OPD Queue")}</h3>
            </div>
            <span className="text-xs font-bold text-gray-400">{t("4 Waiting")}</span>
          </div>

          <div className="space-y-2.5">
            {PATIENT_QUEUE.map((pt, idx) => {
              const isSelected = idx === activePatientIndex;
              return (
                <div
                  key={pt.id}
                  onClick={() => {
                    setActivePatientIndex(idx);
                    setConsultCompleted(false);
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-[#F3FAF7] border-[#087F68] shadow-xs"
                      : "bg-gray-50/70 border-gray-200 hover:bg-gray-100/70"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#172D2A]">{pt.name}</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-gray-200 text-gray-600">
                        {pt.token}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1">{pt.chiefComplaint}</p>
                    <div className="text-[10px] text-gray-400 flex items-center gap-2">
                      <span>BP: {pt.vitals.bp}</span>
                      <span>•</span>
                      <span>{pt.time}</span>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 ${
                      pt.triage === "Red"
                        ? "bg-rose-100 text-rose-700"
                        : pt.triage === "Yellow"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {pt.triage}
                  </span>
                </div>
              );
            })}
          </div>

          <Link
            to="/doctor/appointments"
            className="w-full py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <span>{t("View Full Appointments Calendar", "পূর্ণ অ্যাপয়েন্টমেন্ট ক্যালেন্ডার দেখুন")}</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 4. HOSPITAL DISPENSARY STOCK & MAINTENANCE           */}
      {/* ---------------------------------------------------- */}
      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-sm text-[#172D2A]">
            {t("Hospital Dispensary Stock & Maintenance", "হাসপাতাল ডিসপেনসারি মজুত ও রক্ষণাবেক্ষণ")}
          </h3>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#DFF5EE] text-[#087F68]">
            {t("All Systems Ready", "সব প্রস্তুত")}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#F5FAF8] border border-[#E7EFEB]">
            <span className="font-bold text-[#087F68] block">{t("Med Stock", "ওষুধের মজুত")}</span>
            <span className="text-gray-600">{t("94% · Emergency & OPD stocked", "৯৪% · জরুরি ও OPD মজুত পর্যাপ্ত")}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#F5FAF8] border border-[#E7EFEB]">
            <span className="font-bold text-[#087F68] block">{t("Equipment", "চিকিৎসা সরঞ্জাম")}</span>
            <span className="text-gray-600">{t("ECG, AED, O₂ Manifold · Active", "ECG, AED, O₂ ম্যানিফোল্ড · সক্রিয়")}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#F5FAF8] border border-[#E7EFEB]">
            <span className="font-bold text-[#087F68] block">{t("Maintenance", "রক্ষণাবেক্ষণ")}</span>
            <span className="text-gray-600">{t("Calibrated · Next check Dec 10", "ক্যালিব্রেটেড · পরবর্তী পরীক্ষা Dec 10")}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
