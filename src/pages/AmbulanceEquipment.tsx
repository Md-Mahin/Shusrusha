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
    <div className="space-y-4">
      {/* Top Animated Gear Banner with Merged Pre-Shift Sign-Off Action */}
      <AmbulanceGearAnimation>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="font-semibold text-[#172D2A]">{t("Emergency Life Support Audit", "জরুরি লাইফ সাপোর্ট অডিট")}</span>
            <span className="text-gray-300">·</span>
            <span className="font-semibold text-emerald-700">{t("6 Systems Online")}</span>
          </div>

          <button
            onClick={() => setSignedOff(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1.5 shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <CheckCircle2 size={15} />
            <span>{signedOff ? t("Shift Certified ✓") : t("Complete Shift Sign-Off")}</span>
          </button>
        </div>
      </AmbulanceGearAnimation>

      {/* Equipment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {/* Gear 1: Main Oxygen */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
              <Gauge size={17} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-[#087F68]">
              88% (1450 PSI)
            </span>
          </div>
          <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Main 1000L O₂ Cylinder", "মূল 1000L O₂ সিলিন্ডার")}</h4>
          <p className="text-xs text-gray-500">
            {t("Wall manifold & dual regulators leak-tested.", "ওয়াল ম্যানিফোল্ড ও ডুয়াল রেগুলেটর পরীক্ষিত।")}
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>{t("Next Inspection: Dec 05", "পরবর্তী পরিদর্শন: Dec 05")}</span>
            <span className="font-bold text-emerald-600">✓ {t("Calibrated", "ক্যালিব্রেটেড")}</span>
          </div>
        </div>

        {/* Gear 2: Portable Oxygen */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
              <Droplets size={17} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-[#087F68]">
              95% ({t("Ready", "প্রস্তুত")})
            </span>
          </div>
          <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Portable Rescue O₂ Cylinder", "পোর্টেবল রেসকিউ O₂ সিলিন্ডার")}</h4>
          <p className="text-xs text-gray-500">
            {t("Backpack rescue unit for high-rise evacuations.", "উঁচু ভবনে উদ্ধারের জন্য ব্যাকপ্যাক ইউনিট প্রস্তুত।")}
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>Flowmeter: 0-15 L/min</span>
            <span className="font-bold text-emerald-600">✓ {t("Ready", "প্রস্তুত")}</span>
          </div>
        </div>

        {/* Gear 3: Transport Ventilator */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Activity size={17} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-blue-100 text-blue-700">
              {t("Tested OK", "পরীক্ষিত OK")}
            </span>
          </div>
          <h4 className="font-extrabold text-sm text-[#172D2A]">{t("ICU Transport Ventilator", "ICU ট্রান্সপোর্ট ভেন্টিলেটর")}</h4>
          <p className="text-xs text-gray-500">
            {t("Hamilton T1 / Mindray · CMV, SIMV, CPAP modes.", "Hamilton T1 / Mindray · CMV, SIMV, CPAP মোড সক্রিয়।")}
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>{t("Battery: 100% (4h reserve)", "ব্যাটারি: ১০০% (৪ ঘণ্টা ব্যাকআপ)")}</span>
            <span className="font-bold text-blue-600">✓ {t("Active", "সক্রিয়")}</span>
          </div>
        </div>

        {/* Gear 4: Defibrillator */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <HeartPulse size={17} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-rose-100 text-rose-700">
              {t("Ready", "প্রস্তুত")}
            </span>
          </div>
          <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Biphasic Defibrillator (AED)", "বাইফেজিক ডিফিব্রিলেটর (AED)")}</h4>
          <p className="text-xs text-gray-500">
            {t("Adult/pediatric pads, 12-lead ECG & SpO₂ ready.", "প্রাপ্তবয়স্ক/শিশু প্যাড ও 12-lead ECG প্রোব প্রস্তুত।")}
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>{t("Pacing Cable: In pouch", "পেসিং কেবল: পাউচে সংরক্ষিত")}</span>
            <span className="font-bold text-rose-600">✓ {t("Tested", "পরীক্ষিত")}</span>
          </div>
        </div>

        {/* Gear 5: Suction Unit */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <ShieldCheck size={17} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-100 text-purple-700">
              {t("Sterile", "জীবাণুমুক্ত")}
            </span>
          </div>
          <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Electric Airway Suction Machine", "ইলেকট্রিক এয়ারওয়ে সাকশন মেশিন")}</h4>
          <p className="text-xs text-gray-500">
            {t("Autoclaved canister & fresh suction tips stocked.", "অটোক্লেভ ক্যানিস্টার ও সাকশন টিপ মজুত রয়েছে।")}
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>{t("Vacuum check: -550 mmHg", "ভ্যাকুয়াম পরীক্ষা: -550 mmHg")}</span>
            <span className="font-bold text-purple-600">✓ {t("Sterile", "জীবাণুমুক্ত")}</span>
          </div>
        </div>

        {/* Gear 6: Sterilization */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Sparkles size={17} />
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-100 text-amber-700">
              {t("Sanitized", "স্যানিটাইজড")}
            </span>
          </div>
          <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Cabin Sanitization & Hygiene", "কেবিন স্যানিটাইজেশন ও পরিচ্ছন্নতা")}</h4>
          <p className="text-xs text-gray-500">
            {t("Mist fogging complete (10:15 AM) · fresh gurney sheets.", "জীবাণুনাশক ফগিং সম্পন্ন (সকাল ১০:১৫) ও নতুন চাদর।")}
          </p>
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-400 flex justify-between">
            <span>{t("Signed: Paramedic Kabir", "স্বাক্ষর: প্যারামেডিক কবির")}</span>
            <span className="font-bold text-amber-600">✓ {t("Hospital Ready", "হাসপাতাল প্রস্তুত")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
