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
    <div className="space-y-4">
      {/* 1 & 2. LEFT HALF ANIMATION + RIGHT HALF 2x2 KPI BUTTONS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-gray-500">
                <span className="text-rose-600 font-bold">{t("Base Station: Dhanmondi 27 Hub")}</span>
                <span>•</span>
                <span className="truncate">{t("Metro-Cha 11-8842")}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-[#172D2A] mt-0.5 leading-tight truncate">
                {t("RapidResponse Unit 04 (ICU Ambulance)")}
              </h2>
            </div>

            {/* Duty Status Selector */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F5FAF8] border border-[#E7EFEB] text-[10px] font-bold shrink-0">
              {[
                { id: "available", label: "🟢 Radar", color: "bg-emerald-600 text-white" },
                { id: "en-route", label: "🟠 En Route", color: "bg-amber-600 text-white" },
                { id: "transporting", label: "🔴 Onboard", color: "bg-rose-600 text-white" },
                { id: "off-duty", label: "⚪ Off", color: "bg-gray-600 text-white" }
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setDutyStatus(st.id as typeof dutyStatus)}
                  className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                    dutyStatus === st.id ? `${st.color} shadow-xs` : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {t(st.label)}
                </button>
              ))}
            </div>
          </div>

          <AmbulanceFleetAnimation />
        </div>

        <div className="grid grid-cols-2 gap-3 h-full">
          <Link
            to="/ambulance/equipment"
            className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Activity size={17} />
              </div>
              <span className="text-xs font-bold text-gray-700 truncate">{t("O₂ Tank Level")}</span>
            </div>
            <span className="text-2xl font-bold text-[#087F68] shrink-0">88%</span>
          </Link>

          <Link
            to="/ambulance/equipment"
            className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck size={17} />
              </div>
              <span className="text-xs font-bold text-gray-700 truncate">{t("Ventilator")}</span>
            </div>
            <span className="text-lg font-bold text-blue-600 shrink-0">{t("Active")}</span>
          </Link>

          <Link
            to="/ambulance/trips"
            className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Clock size={17} />
              </div>
              <span className="text-xs font-bold text-gray-700 truncate">{t("Avg Arrival")}</span>
            </div>
            <span className="text-2xl font-bold text-[#172D2A] shrink-0">7.4m</span>
          </Link>

          <Link
            to="/ambulance/reviews"
            className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Star size={17} className="fill-amber-500" />
              </div>
              <span className="text-xs font-bold text-gray-700 truncate">{t("Fleet Rating")}</span>
            </div>
            <span className="text-2xl font-bold text-[#172D2A] shrink-0">4.9</span>
          </Link>
        </div>
      </section>

      {/* 3. INCOMING EMERGENCY DISPATCH & ACTIVE TRIP */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Live Incoming Dispatch Call (7 cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-rose-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black animate-pulse shrink-0">
                <Ambulance size={19} />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-600">
                  {t("Incoming 999 Priority Dispatch")}
                </span>
                <h3 className="text-base sm:text-lg font-black text-[#172D2A] leading-snug">
                  {t("Code Red: Acute Severe Chest Pain & Dyspnea")}
                </h3>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 self-start sm:self-auto shrink-0">
              {t("1.2 km • ETA 4 mins")}
            </span>
          </div>

          {/* Patient Details & Locations */}
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold">{t("Patient:")}</span>
                <span className="font-bold text-gray-900">Abdul Karim (56y, Male)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold">{t("Attendant Contact:")}</span>
                <span className="font-semibold text-gray-800">+880 1711-998877 (Tariq)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold">{t("Required Equipment:")}</span>
                <span className="font-bold text-rose-600">{t("High-Flow O₂ Mask + Stretcher")}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/60 space-y-0.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700">
                  <MapPin size={13} />
                  <span>{t("Pickup Location:")}</span>
                </div>
                <p className="text-xs font-bold text-gray-800">{t("House 42, Road 27, Dhanmondi")}</p>
                <p className="text-[11px] text-gray-500">{t("Opposite Dhanmondi Lake Park")}</p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/60 space-y-0.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#087F68]">
                  <Navigation size={13} />
                  <span>{t("Target Hospital:")}</span>
                </div>
                <p className="text-xs font-bold text-gray-800">{t("Dhaka Medical College Hospital")}</p>
                <p className="text-[11px] text-gray-500">{t("Emergency Cardiac CCU Wing")}</p>
              </div>
            </div>
          </div>

          {/* Fare Transparency */}
          <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-center justify-between text-xs">
            <span className="text-amber-900 font-semibold">
              {t("Metered Fare:", "স্বচ্ছ মিটার ভাড়া:")} <b>৳ 1,800</b>
            </span>
            <span className="font-bold text-amber-700">{t("ICU Category")}</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setRequestAccepted(true);
                  setDutyStatus("en-route");
                }}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition cursor-pointer shadow-xs flex items-center gap-1.5 ${
                  requestAccepted
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 hover:bg-rose-700 text-white"
                }`}
              >
                <CheckCircle2 size={15} />
                <span>{requestAccepted ? t("Dispatched ✓ (Navigating...)") : t("Accept Emergency Dispatch")}</span>
              </button>

              <a
                href="tel:+8801711998877"
                className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition flex items-center gap-1.5"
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
        <div className="lg:col-span-5 bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <div className="flex items-center gap-2">
              <Gauge size={17} className="text-[#087F68]" />
              <h3 className="font-extrabold text-sm sm:text-base text-[#172D2A]">{t("Life Support Equipment Checklist")}</h3>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {t("100% Certified")}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { item: "Main 1000L Oxygen Cylinder", status: "88% Full (Tested)" },
              { item: "Portable Rescue Oxygen Bottle", status: "95% Full (Ready)" },
              { item: "Biphasic Defibrillator (AED)", status: "Battery 100% · Pads OK" },
              { item: "Electric Suction Apparatus", status: "Tested & Sterilized" },
              { item: "Collapsible Wheeled Gurney", status: "Hydraulic locks verified" },
              { item: "Spinal Backboard & Cervical Collars", status: "3 adult, 1 pediatric" }
            ].map((chk, i) => (
              <div
                key={i}
                className="px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="font-bold text-gray-800 block truncate">{chk.item}</span>
                  <span className="text-[11px] text-gray-500">{chk.status}</span>
                </div>
                <span className="text-emerald-600 font-black text-xs shrink-0">{t("✓ OK")}</span>
              </div>
            ))}
          </div>

          <Link
            to="/ambulance/reviews"
            className="w-full py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span>{t("Patient Reviews (4.9 ★)")}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
