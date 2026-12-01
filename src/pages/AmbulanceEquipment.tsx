import { useState } from "react";
import AmbulanceGearAnimation from "../components/AmbulanceGearAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  Activity,
  Gauge,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Droplets,
  HeartPulse
} from "lucide-react";

export default function AmbulanceEquipment() {
  const { t } = useLanguage();
  const [signedOff, setSignedOff] = useState(false);

  return (
    <div className="space-y-6">
      {/* 0. Top Animated Life Support Gear & O2 Manifold Banner */}
      <AmbulanceGearAnimation />

      {/* Header */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold">
            <Activity size={14} />
            <span>{t("Emergency Life Support Audit", "জরুরি লাইফ সাপোর্ট অডিট")}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
            {t("Ambulance Medical Gear & Oxygen Systems")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            {t("Daily pre-shift calibration, cylinder pressure audit, ventilator testing, and sanitation logs.", "দৈনিক শিফট-পূর্ব ক্যালিব্রেশন, সিলিন্ডার চাপ ও ভেন্টিলেটর পরীক্ষা।")}
          </p>
        </div>

        <button
          onClick={() => setSignedOff(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition flex items-center gap-2 shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <CheckCircle2 size={16} />
          <span>{signedOff ? t("Shift Certified ✓") : t("Complete Shift Sign-Off")}</span>
        </button>
      </div>

      {/* Equipment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Gear 1: Main Oxygen */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
              <Gauge size={18} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-[#087F68]">
              88% (1450 PSI)
            </span>
          </div>
          <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">Main 1000L O₂ Cylinder</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Connected to central ambulance wall manifold. Dual pressure gauge tested without leakage.
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Next Inspection: Dec 05</span>
            <span className="font-bold text-emerald-600">✓ Calibrated</span>
          </div>
        </div>

        {/* Gear 2: Portable Oxygen */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
              <Droplets size={18} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-[#087F68]">
              95% (Ready)
            </span>
          </div>
          <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">Portable Rescue O₂ Cylinder</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Carried by paramedic inside backpacks for high-rise apartment and stairwell rescues.
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Flowmeter: 0-15 L/min</span>
            <span className="font-bold text-emerald-600">✓ Ready</span>
          </div>
        </div>

        {/* Gear 3: Transport Ventilator */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Activity size={18} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-blue-100 text-blue-700">
              Tested OK
            </span>
          </div>
          <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">ICU Transport Ventilator</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Hamilton T1 / Mindray portable ventilator. Modes: CMV, SIMV, CPAP. Clean viral filters fitted.
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Battery: 100% (4h reserve)</span>
            <span className="font-bold text-blue-600">✓ Active</span>
          </div>
        </div>

        {/* Gear 4: Defibrillator */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <HeartPulse size={18} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-rose-100 text-rose-700">
              Ready
            </span>
          </div>
          <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">Biphasic Defibrillator (AED)</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Adult & pediatric paddles, 12-lead ECG monitoring cables, and pulse oximeter probe tested.
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Pacing Cable: In pouch</span>
            <span className="font-bold text-rose-600">✓ Tested</span>
          </div>
        </div>

        {/* Gear 5: Suction Unit */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <ShieldCheck size={18} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-100 text-purple-700">
              Sterile
            </span>
          </div>
          <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">Electric Airway Suction Machine</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            High vacuum (-600 mmHg), autoclave canister sanitized, yankauer suction tips stocked.
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Vacuum check: -550 mmHg</span>
            <span className="font-bold text-purple-600">✓ Sterile</span>
          </div>
        </div>

        {/* Gear 6: Sterilization */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Sparkles size={18} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-100 text-amber-700">
              Sanitized
            </span>
          </div>
          <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">Cabin Sanitization & Hygiene</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Full antiseptic mist fogging completed post-trip at 10:15 AM. Fresh sterile disposable sheets on gurney.
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Signed: Paramedic Kabir</span>
            <span className="font-bold text-amber-600">✓ Hospital Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}
