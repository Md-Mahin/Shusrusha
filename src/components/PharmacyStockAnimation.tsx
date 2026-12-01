import { motion } from "motion/react";
import { Pill } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function PharmacyStockAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F2FAF7] border border-[#CFEBE1] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#087F68 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFF5EE] text-[#087F68] text-xs font-bold">
            <Pill size={14} className="text-[#087F68]" />
            <span>{t("Digital Pharmacy & Verified Medicine Stock", "ডিজিটাল ফার্মেসি ও যাচাইকৃত ওষুধের মজুত")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Real-Time Dispensary Stock & Cold-Chain Tracker", "লাইভ ডিসপেনসারি স্টক ও কোল্ড-চেইন ট্র্যাকার")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Compare prices across licensed model pharmacies, verify manufacturer batch QR codes, and confirm 2°C–8°C insulin cold-chain storage.", "লাইসেন্সপ্রাপ্ত মডেল ফার্মেসিতে ওষুধের মূল্য তুলনা এবং ব্যাচ ও কোল্ড-চেইন যাচাই করুন।")}
          </p>
        </div>

        {/* Center / Right Animated Medicine Bottle, Capsules & Barcode Laser SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#D2EFE5" />

            {/* 1. MEDICINE BOTTLE (Center-Left) */}
            <g transform="translate(65, 30)">
              {/* Bottle Cap */}
              <rect x="22" y="10" width="36" height="12" rx="3" fill="#087F68" stroke="#055B4B" strokeWidth="1.5" />
              <line x1="28" y1="13" x2="28" y2="19" stroke="#FFF" strokeWidth="1" opacity="0.5" />
              <line x1="34" y1="13" x2="34" y2="19" stroke="#FFF" strokeWidth="1" opacity="0.5" />
              <line x1="40" y1="13" x2="40" y2="19" stroke="#FFF" strokeWidth="1" opacity="0.5" />
              <line x1="46" y1="13" x2="46" y2="19" stroke="#FFF" strokeWidth="1" opacity="0.5" />
              <line x1="52" y1="13" x2="52" y2="19" stroke="#FFF" strokeWidth="1" opacity="0.5" />

              {/* Bottle Neck */}
              <rect x="28" y="22" width="24" height="8" fill="#FFF" stroke="#087F68" strokeWidth="1.5" />

              {/* Bottle Body */}
              <rect x="14" y="28" width="52" height="60" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />

              {/* Label */}
              <rect x="18" y="42" width="44" height="34" rx="3" fill="#DFF5EE" />
              {/* Medical Rx Cross on Label */}
              <rect x="37" y="48" width="6" height="18" rx="1.5" fill="#087F68" />
              <rect x="31" y="54" width="18" height="6" rx="1.5" fill="#087F68" />
              {/* Dosage lines */}
              <line x1="24" y1="70" x2="56" y2="70" stroke="#087F68" strokeWidth="1.5" strokeDasharray="3 2" />
            </g>

            {/* 2. MEDICINE BOX WITH ACTIVE SCANNING LASER BEAM (Center) */}
            <g transform="translate(155, 36)">
              {/* Box Package */}
              <rect x="0" y="8" width="68" height="74" rx="6" fill="#FFFFFF" stroke="#087F68" strokeWidth="2" />
              <rect x="0" y="8" width="68" height="16" rx="4" fill="#087F68" />
              <text x="34" y="19.5" textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
                SHUSRUSHA
              </text>

              {/* Barcode Strips on Box */}
              <g transform="translate(12, 38)">
                <line x1="0" y1="0" x2="0" y2="28" stroke="#172D2A" strokeWidth="2" />
                <line x1="5" y1="0" x2="5" y2="28" stroke="#172D2A" strokeWidth="1" />
                <line x1="9" y1="0" x2="9" y2="28" stroke="#172D2A" strokeWidth="3" />
                <line x1="16" y1="0" x2="16" y2="28" stroke="#172D2A" strokeWidth="1" />
                <line x1="21" y1="0" x2="21" y2="28" stroke="#172D2A" strokeWidth="2" />
                <line x1="27" y1="0" x2="27" y2="28" stroke="#172D2A" strokeWidth="1.5" />
                <line x1="33" y1="0" x2="33" y2="28" stroke="#172D2A" strokeWidth="3" />
                <line x1="41" y1="0" x2="41" y2="28" stroke="#172D2A" strokeWidth="1" />
              </g>

              {/* SWEEPING GREEN LASER SCANNER BEAM */}
              <motion.line
                x1="-6"
                y1="36"
                x2="74"
                y2="36"
                stroke="#10B981"
                strokeWidth="2.5"
                filter="drop-shadow(0 0 4px #10B981)"
                animate={{
                  y: [2, 38, 2]
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </g>

            {/* 3. FLOATING CAPSULES & TABLETS DROPPING (Dynamic Motion) */}
            {/* Capsule 1: Teal / White */}
            <motion.g
              animate={{
                y: [-6, 12, -6],
                rotate: [-15, 20, -15]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "260px 48px" }}
            >
              <g transform="translate(250, 40)">
                <path d="M0 14 V7 A7 7 0 0 1 14 7 V14 Z" fill="#087F68" />
                <path d="M0 14 H14 V21 A7 7 0 0 1 0 21 Z" fill="#FFFFFF" />
                <rect x="0" y="0" width="14" height="28" rx="7" stroke="#087F68" strokeWidth="1" fill="none" />
                <circle cx="7" cy="7" r="1.5" fill="#FFF" opacity="0.6" />
              </g>
            </motion.g>

            {/* Capsule 2: Rose / Amber */}
            <motion.g
              animate={{
                y: [8, -8, 8],
                rotate: [25, -10, 25]
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              style={{ transformOrigin: "285px 75px" }}
            >
              <g transform="translate(275, 68)">
                <path d="M0 12 V6 A6 6 0 0 1 12 6 V12 Z" fill="#F59E0B" />
                <path d="M0 12 H12 V18 A6 6 0 0 1 0 18 Z" fill="#E11D48" />
              </g>
            </motion.g>

            {/* Round Tablet */}
            <motion.g
              animate={{ scale: [1, 1.15, 1], y: [-3, 3, -3] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "245px 85px" }}
            >
              <circle cx="245" cy="85" r="9" fill="#FFFFFF" stroke="#087F68" strokeWidth="2" />
              <line x1="239" y1="85" x2="251" y2="85" stroke="#087F68" strokeWidth="1.5" />
            </motion.g>

            {/* 4. COLD-CHAIN 4°C GAUGE BADGE (Rightmost) */}
            <g transform="translate(290, 42)">
              <rect x="0" y="0" width="80" height="52" rx="8" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.5" />
              <text x="40" y="17" textAnchor="middle" fill="#3B82F6" fontSize="8.5" fontWeight="900" fontFamily="sans-serif">
                COLD CHAIN
              </text>
              <text x="33" y="36" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="900" fontFamily="sans-serif">
                4°C
              </text>
              <motion.circle
                cx="56"
                cy="31"
                r="4"
                fill="#60A5FA"
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <text x="40" y="47" textAnchor="middle" fill="#64748B" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                ✓ 2°C–8°C Verified
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
