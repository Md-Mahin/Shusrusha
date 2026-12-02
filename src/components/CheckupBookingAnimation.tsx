import { motion } from "motion/react";
import { Stethoscope } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function CheckupBookingAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F2FAF7] border border-[#CFEBE1] rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#087F68 0.75px, transparent 0.75px)",
          backgroundSize: "16px 16px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left Information Badge */}
        <div className="space-y-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DFF5EE] text-[#087F68] text-[11px] font-bold">
            <Stethoscope size={13} className="text-[#087F68]" aria-hidden="true" />
            <span>{t("Direct Doctor & Hospital Checkup", "সরাসরি ডাক্তার ও হাসপাতাল চেকআপ")}</span>
          </div>
          <h3 className="text-base sm:text-xl font-black text-[#172D2A] leading-tight">
            {t("Specialist Appointment & Transparent Fee Booking", "বিশেষজ্ঞ অ্যাপয়েন্টমেন্ট ও স্বচ্ছ ফি বুকিং")}
          </h3>
        </div>

        {/* Center / Right Animated Clinical Checkup Clipboard, Stethoscope Pulse & Verified Fee SVG */}
        <div className="w-full md:w-auto flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[250px] h-[82px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="135" ry="7" fill="#D2EFE5" />

            {/* 1. PULSING STETHOSCOPE BADGE (Left) */}
            <g transform="translate(36, 28)">
              <motion.circle
                cx="38"
                cy="42"
                r="28"
                fill="#DFF5EE"
                stroke="#087F68"
                strokeWidth="2"
                animate={{ scale: [1, 1.1, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "38px 42px" }}
              />
              {/* Stethoscope tube arc & chest piece */}
              <path
                d="M27 28 V42 C27 49 32 54 38 54 C44 54 49 49 49 42 V28"
                stroke="#087F68"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="38" cy="59" r="5" fill="#087F68" />
              <circle cx="27" cy="26" r="2.5" fill="#0F172A" />
              <circle cx="49" cy="26" r="2.5" fill="#0F172A" />
            </g>

            {/* Connecting Pulse Trace */}
            <motion.path
              d="M108 70 H130 L137 56 L144 82 L151 64 L156 70 H174"
              stroke="#087F68"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* 2. CHECKUP SLOT CLIPBOARD (Center) */}
            <g transform="translate(178, 18)">
              <rect x="0" y="10" width="76" height="86" rx="10" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.2" />
              <rect x="20" y="4" width="36" height="12" rx="4" fill="#087F68" />
              {/* Checklist rows */}
              <motion.path
                d="M14 34 L18 38 L25 30"
                stroke="#10B981"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
              <rect x="31" y="32" width="32" height="5" rx="2.5" fill="#CBD5E1" />

              <motion.path
                d="M14 54 L18 58 L25 50"
                stroke="#10B981"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 }}
              />
              <rect x="31" y="52" width="26" height="5" rx="2.5" fill="#CBD5E1" />

              <rect x="14" y="72" width="48" height="12" rx="4" fill="#087F68" />
              <text x="38" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
                BOOKED
              </text>
            </g>

            {/* 3. FLOATING TRANSPARENT FEE TAG (Right) */}
            <g transform="translate(274, 34)">
              <motion.g
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect x="0" y="0" width="84" height="44" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
                <text x="42" y="17" textAnchor="middle" fill="#2563EB" fontSize="8" fontWeight="800" fontFamily="sans-serif">
                  VISIT FEE
                </text>
                <text x="42" y="33" textAnchor="middle" fill="#172D2A" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                  ৳ 800
                </text>
              </motion.g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
