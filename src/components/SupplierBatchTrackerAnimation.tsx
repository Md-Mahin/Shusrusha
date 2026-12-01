import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SupplierBatchTrackerAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F0F7FF] border border-[#BAE6FD] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#0284C7 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
            <ShieldCheck size={14} className="text-blue-600" />
            <span>{t("DGDA Drug Quality & Shelf-Life Compliance", "DGDA ওষুধের মান ও মেয়াদ তদারকি")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Batch QR Barcodes & Expiration Countdown Tracker", "ব্যাচ QR বারকোড ও মেয়াদ গণনা ট্র্যাকার")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Verify factory production lots, track days remaining to shelf expiration, prevent dead stock, and maintain regulatory DGDA compliance.", "কারখানার উৎপাদন ব্যাচ যাচাই, মেয়াদোত্তীর্ণের বাকি দিন পর্যবেক্ষণ ও DGDA নীতিমালা অনুসরণ।")}
          </p>
        </div>

        {/* Center / Right Animated Batch Bottle, Countdown Dial & Laser SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#DBEAFE" />

            {/* 1. CENTRAL MEDICINE VIAL / BOTTLE WITH BATCH LOT CODE */}
            <g transform="translate(136, 38)">
              {/* Bottle Cap */}
              <rect x="18" y="4" width="28" height="10" rx="2.5" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
              {/* Bottle Neck */}
              <rect x="22" y="14" width="20" height="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              {/* Bottle Body */}
              <rect x="10" y="20" width="44" height="64" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />

              {/* Medicine Label */}
              <rect x="14" y="32" width="36" height="42" rx="3" fill="#F0F9FF" />
              {/* Cross symbol on label */}
              <rect x="29" y="38" width="6" height="14" rx="1.5" fill="#0284C7" />
              <rect x="25" y="42" width="14" height="6" rx="1.5" fill="#0284C7" />

              {/* Batch Code Text on Label */}
              <rect x="16" y="58" width="32" height="12" rx="2" fill="#E0F2FE" />
              <text x="32" y="66" textAnchor="middle" fill="#0369A1" fontSize="5.5" fontWeight="900" fontFamily="monospace">
                LOT B-101
              </text>
            </g>

            {/* 2. CIRCULAR EXPIRY COUNTDOWN GAUGE (Center-Right) */}
            <g transform="translate(205, 46)">
              {/* Dial Track Ring */}
              <circle cx="32" cy="32" r="28" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="4" />
              {/* Safe Green Progress Ring Arc */}
              <motion.circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="#10B981"
                strokeWidth="4"
                strokeDasharray="175"
                strokeDashoffset="35"
                strokeLinecap="round"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "32px 32px" }}
              />

              {/* Countdown Inside Dial */}
              <text x="32" y="30" textAnchor="middle" fill="#172D2A" fontSize="11" fontWeight="900" fontFamily="sans-serif">
                215d
              </text>
              <text x="32" y="40" textAnchor="middle" fill="#10B981" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
                SAFE
              </text>

              {/* Sweeping Laser QR Beam */}
              <motion.line
                x1="-10"
                y1="32"
                x2="74"
                y2="32"
                stroke="#3B82F6"
                strokeWidth="2"
                filter="drop-shadow(0 0 4px #3B82F6)"
                animate={{ y: [-16, 16, -16] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>

            {/* 3. BATCH BEX-2024-NP9 BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#E0F2FE" />
                <circle cx="13" cy="17" r="2.5" fill="#0284C7" />
                <text x="24" y="14.5" textAnchor="start" fill="#0369A1" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  BATCH: BEX-2024-NP9
                </text>
                <text x="24" y="25" textAnchor="start" fill="#0284C7" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  15,000 Units Available
                </text>
              </g>
            </motion.g>

            {/* 4. EXPIRY 215 DAYS SAFE BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  EXPIRY: 215 DAYS
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Verified Safe to Dispense
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
