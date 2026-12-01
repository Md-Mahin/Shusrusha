import { useState } from "react";
import { Link } from "react-router-dom";
import AmbulanceFleetAnimation from "../components/AmbulanceFleetAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  Ambulance,
  MapPin,
  Clock,
  PhoneCall,
  CheckCircle2,
  Activity,
  Gauge,
  ShieldCheck,
  Navigation,
  ArrowRight,
  Star
} from "lucide-react";

export default function AmbulanceDashboard() {
  const { t } = useLanguage();
  const [dutyStatus, setDutyStatus] = useState<"available" | "en-route" | "transporting" | "off-duty">("available");
  const [requestAccepted, setRequestAccepted] = useState(false);

  return (
    <div className="space-y-7">
      {/* ---------------------------------------------------- */}
      {/* 1. HEADER & STATUS SWITCHER                          */}
      {/* ---------------------------------------------------- */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{t("Sunday, November 29, 2026")}</span>
            <span>•</span>
            <span className="text-rose-600 font-bold">{t("Base Station: Dhanmondi 27 Hub")}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#172D2A] mt-1">
            {t("RapidResponse Unit 04 (ICU Ambulance)")}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {t("Driver: Mohammad Kabir • Paramedic Lead: Dr. Sumon Ahmed • Vehicle Reg: Dhaka Metro-Cha 11-8842")}
          </p>
        </div>

        {/* Duty Status Selector */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white border border-[#E7EFEB] shadow-xs self-start md:self-auto text-xs font-bold">
          {[
            { id: "available", label: "🟢 Radar Available", color: "bg-emerald-600 text-white" },
            { id: "en-route", label: "🟠 En Route", color: "bg-amber-600 text-white" },
            { id: "transporting", label: "🔴 Patient Onboard", color: "bg-rose-600 text-white" },
            { id: "off-duty", label: "⚪ Off Duty", color: "bg-gray-600 text-white" }
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setDutyStatus(st.id as typeof dutyStatus)}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
                dutyStatus === st.id ? `${st.color} shadow-xs` : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {t(st.label)}
            </button>
          ))}
        </div>
      </section>

      {/* ICU Ambulance Rapid Response Corridor Animation */}
      <AmbulanceFleetAnimation />

      {/* ---------------------------------------------------- */}
      {/* 2. FLEET & EQUIPMENT VITALS                          */}
      {/* ---------------------------------------------------- */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Main O₂ Tank Level")}</span>
            <Activity size={18} className="text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#087F68]">88%</span>
            <span className="text-xs text-emerald-600 font-bold">1450 PSI</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("Flowmeter & dual regulators ready")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Transport Ventilator")}</span>
            <ShieldCheck size={18} className="text-blue-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-blue-600">{t("Active")}</span>
            <span className="text-xs text-blue-500 font-bold">{t("Self-Test OK")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("Battery 100% • Backup circuit primed")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Average Arrival Time")}</span>
            <Clock size={18} className="text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#172D2A]">7.4 m</span>
            <span className="text-xs text-emerald-600 font-bold">{t("-2.1m faster")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("Dhanmondi / Mirpur corridor")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">{t("Patient Trust Rating")}</span>
            <Star size={18} className="text-amber-500 fill-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#172D2A]">4.9</span>
            <span className="text-xs text-amber-600 font-bold">{t("Top Fleet")}</span>
          </div>
          <p className="text-[11px] text-gray-400">{t("92 verified emergency reviews")}</p>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. INCOMING EMERGENCY DISPATCH & ACTIVE TRIP         */}
      {/* ---------------------------------------------------- */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Incoming Dispatch Call (7 cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-rose-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-5 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-black animate-pulse">
                <Ambulance size={22} />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-600">
                  {t("Incoming 999 Priority Dispatch")}
                </span>
                <h3 className="text-lg font-black text-[#172D2A]">
                  {t("Code Red: Acute Severe Chest Pain & Dyspnea")}
                </h3>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-50 text-rose-700 border border-rose-200 self-start sm:self-auto">
              {t("1.2 km away • ETA 4 mins")}
            </span>
          </div>

          {/* Patient Details & Locations */}
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold">{t("Patient:")}</span>
                <span className="font-black text-gray-900">Abdul Karim (56y, Male)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold">{t("Attendant Contact:")}</span>
                <span className="font-bold text-gray-800">+880 1711-998877 (Tariq)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold">{t("Required Equipment:")}</span>
                <span className="font-bold text-rose-600">{t("High-Flow Oxygen Mask + Portable Stretcher")}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/60 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700">
                  <MapPin size={14} />
                  <span>{t("Pickup Location:")}</span>
                </div>
                <p className="text-xs font-extrabold text-gray-800">{t("House 42, Road 27, Dhanmondi")}</p>
                <p className="text-[11px] text-gray-500">{t("Opposite Dhanmondi Lake Park")}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#087F68]">
                  <Navigation size={14} />
                  <span>{t("Target Hospital:")}</span>
                </div>
                <p className="text-xs font-extrabold text-gray-800">{t("Dhaka Medical College Hospital")}</p>
                <p className="text-[11px] text-gray-500">{t("Emergency Cardiac CCU Wing")}</p>
              </div>
            </div>
          </div>

          {/* Fare Transparency */}
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-center justify-between text-xs">
            <span className="text-amber-900 font-semibold">
              {t("Transparent Meter Fare:", "স্বচ্ছ মিটার ভাড়া:")} <b>৳ 1,800</b>{" "}
              {t("(No bargaining, digital receipt)", "(দরদাম নয়, ডিজিটাল রসিদ)")}
            </span>
            <span className="font-bold text-amber-700">{t("ICU Category")}</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setRequestAccepted(true);
                  setDutyStatus("en-route");
                }}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer shadow-xs flex items-center gap-2 ${
                  requestAccepted
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 hover:bg-rose-700 text-white"
                }`}
              >
                <CheckCircle2 size={16} />
                <span>{requestAccepted ? t("Dispatched ✓ (Navigating...)") : t("Accept Emergency Dispatch")}</span>
              </button>

              <a
                href="tel:+8801711998877"
                className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs sm:text-sm transition flex items-center gap-1.5"
              >
                <PhoneCall size={14} />
                <span>{t("Call Attendant")}</span>
              </a>
            </div>

            <Link
              to="/ambulance/trips"
              className="text-xs font-bold text-[#087F68] hover:underline flex items-center gap-1"
            >
              <span>{t("View Route on GPS Radar")}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Vehicle Checklist & Ready Status (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <Gauge size={18} className="text-[#087F68]" />
              <h3 className="font-extrabold text-base text-[#172D2A]">{t("Life Support Equipment Checklist")}</h3>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {t("100% Certified")}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { item: "Main 1000L Oxygen Cylinder", status: "88% Full (Tested)", ok: true },
              { item: "Portable Rescue Oxygen Bottle", status: "95% Full (Ready for high-rise pickup)", ok: true },
              { item: "Biphasic Defibrillator (AED)", status: "Battery 100% (Electrodes intact)", ok: true },
              { item: "Electric Suction Apparatus", status: "Tested & Sterilized", ok: true },
              { item: "Collapsible Wheeled Gurney", status: "Hydraulic locks verified", ok: true },
              { item: "Spinal Backboard & Cervical Collars", status: "3 adult, 1 pediatric collar", ok: true }
            ].map((chk, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between gap-2"
              >
                <div>
                  <span className="font-bold text-gray-800 block">{chk.item}</span>
                  <span className="text-[11px] text-gray-500">{chk.status}</span>
                </div>
                <span className="text-emerald-600 font-black text-xs">{t("✓ OK")}</span>
              </div>
            ))}
          </div>

          <Link
            to="/ambulance/reviews"
            className="w-full py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span>{t("Check Patient Reviews & Feedback (4.9 ★)")}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
