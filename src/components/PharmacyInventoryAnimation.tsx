import { motion } from "motion/react";
import { Package } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function PharmacyInventoryAnimation() {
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
            <Package size={14} className="text-[#087F68]" />
            <span>{t("Smart Dispensary Inventory Control", "স্মার্ট ডিসপেনসারি ইনভেন্টরি নিয়ন্ত্রণ")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Medicine Catalog & Batch Barcode Scanner", "ওষুধের তালিকা ও ব্যাচ বারকোড স্ক্যানার")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Live stock audits, automated low-stock warnings, manufacturer expiry tracking, and real-time point-of-sale inventory adjustments.", "লাইভ মজুত অডিট, কম মজুতে স্বয়ংক্রিয় সতর্কতা, মেয়াদ পর্যবেক্ষণ ও তাৎক্ষণিক ইনভেন্টরি হালনাগাদ।")}
          </p>
        </div>

        {/* Center / Right Animated Shelves, Barcode Scanner Laser & Medicine Boxes SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#D2EFE5" />

            {/* 1. DISPENSARY STOCK SHELVES & MEDICINE PACKAGES */}
            <g transform="translate(142, 42)">
              {/* Shelf Back Rack */}
              <rect x="0" y="4" width="96" height="76" rx="6" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />
              {/* Shelf Divider Bar */}
              <line x1="0" y1="42" x2="96" y2="42" stroke="#087F68" strokeWidth="2" />

              {/* TOP SHELF ITEMS */}
              {/* Syrup Bottle */}
              <rect x="10" y="16" width="16" height="24" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="14" y="11" width="8" height="5" rx="1.5" fill="#0284C7" />
              <rect x="13" y="24" width="10" height="10" rx="1" fill="#BAE6FD" />

              {/* Medicine Box with Barcode */}
              <rect x="32" y="14" width="34" height="26" rx="4" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.8" />
              <rect x="32" y="14" width="34" height="8" rx="2" fill="#087F68" />
              <g transform="translate(36, 26)">
                <line x1="0" y1="0" x2="0" y2="10" stroke="#172D2A" strokeWidth="1.5" />
                <line x1="4" y1="0" x2="4" y2="10" stroke="#172D2A" strokeWidth="1" />
                <line x1="8" y1="0" x2="8" y2="10" stroke="#172D2A" strokeWidth="2" />
                <line x1="14" y1="0" x2="14" y2="10" stroke="#172D2A" strokeWidth="1.5" />
                <line x1="20" y1="0" x2="20" y2="10" stroke="#172D2A" strokeWidth="1" />
                <line x1="24" y1="0" x2="24" y2="10" stroke="#172D2A" strokeWidth="2" />
              </g>

              {/* Tablet Blister Strip */}
              <rect x="72" y="16" width="15" height="24" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="79.5" cy="22" r="2.5" fill="#F59E0B" />
              <circle cx="79.5" cy="30" r="2.5" fill="#F59E0B" />

              {/* BOTTOM SHELF ITEMS */}
              {/* Large Antibiotic Box */}
              <rect x="10" y="48" width="42" height="26" rx="4" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.8" />
              <rect x="10" y="48" width="12" height="26" rx="2" fill="#DFF5EE" />
              <line x1="26" y1="56" x2="48" y2="56" stroke="#087F68" strokeWidth="2" />
              <line x1="26" y1="62" x2="42" y2="62" stroke="#94A3B8" strokeWidth="1.5" />

              {/* Dropper Bottle */}
              <rect x="58" y="50" width="14" height="24" rx="3" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" />
              <rect x="62" y="45" width="6" height="5" rx="1.5" fill="#EF4444" />

              {/* Ampoule Box */}
              <rect x="76" y="52" width="12" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.2" />

              {/* 2. SWEEPING LASER SCANNER BEAM */}
              <motion.line
                x1="-6"
                y1="27"
                x2="102"
                y2="27"
                stroke="#10B981"
                strokeWidth="2.5"
                filter="drop-shadow(0 0 5px #10B981)"
                animate={{ y: [0, 48, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>

            {/* 3. STOCK LEVEL 94% BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#DFF5EE" />
                <path d="M11 17 L12.5 18.5 L15.5 15" stroke="#087F68" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  STOCK LEVEL: 94%
                </text>
                <text x="24" y="25" textAnchor="start" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  5 Items · 2 Low Stock
                </text>
              </g>
            </motion.g>

            {/* 4. BARCODE SCAN OK BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  BARCODE SCAN: OK
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Verified Batch Valid
                </text>
              </g>
            </motion.g>

            {/* 5. FLOATING CAPSULE & TABLET (Right Lower) */}
            <motion.g
              animate={{
                y: [-4, 6, -4],
                rotate: [15, -15, 15]
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "275px 95px" }}
            >
              <g transform="translate(268, 88)">
                <path d="M0 12 V6 A6 6 0 0 1 12 6 V12 Z" fill="#087F68" />
                <path d="M0 12 H12 V18 A6 6 0 0 1 0 18 Z" fill="#FFFFFF" />
                <rect x="0" y="0" width="12" height="24" rx="6" stroke="#087F68" strokeWidth="1" fill="none" />
              </g>
            </motion.g>

            <motion.g
              animate={{
                y: [4, -4, 4],
                rotate: [-20, 10, -20]
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              style={{ transformOrigin: "320px 98px" }}
            >
              <g transform="translate(315, 92)">
                <path d="M0 10 V5 A5 5 0 0 1 10 5 V10 Z" fill="#F59E0B" />
                <path d="M0 10 H10 V15 A5 5 0 0 1 0 15 Z" fill="#E11D48" />
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
