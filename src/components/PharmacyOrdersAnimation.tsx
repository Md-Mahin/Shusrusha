import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function PharmacyOrdersAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#EDF8F5] border border-[#BCE8DB] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <ShoppingBag size={14} className="text-emerald-700" />
            <span>{t("Prescription Dispensing & Order Fulfillment", "প্রেসক্রিপশন বিতরণ ও অর্ডার সম্পন্নকরণ")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Customer Medicine Bagging & Dispatch Counter", "গ্রাহকের ওষুধ প্যাকিং ও ডিসপ্যাচ কাউন্টার")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Review incoming patient prescriptions, verify digital payment receipts, pack sealed medicine bags, and coordinate courier dispatches.", "রোগীর প্রেসক্রিপশন যাচাই, ডিজিটাল পেমেন্ট নিশ্চিতকরণ, ওষুধ প্যাকিং ও কুরিয়ার ডেলিভারি সমন্বয়।")}
          </p>
        </div>

        {/* Center / Right Animated Pharmacy Bag, Medicine Dispense & Receipt SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#CFECE3" />

            {/* 1. CENTRAL PHARMACY KRAFT DELIVERY BAG */}
            <motion.g
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "190px 105px" }}
            >
              <g transform="translate(150, 42)">
                {/* Paper Bag Handle */}
                <path
                  d="M26 18 C26 6, 54 6, 54 18"
                  stroke="#087F68"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Bag Body */}
                <path
                  d="M10 18 L70 18 L64 80 L16 80 Z"
                  fill="#FFFFFF"
                  stroke="#087F68"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Bag Top Fold Flap */}
                <polygon points="10,18 70,18 67,26 13,26" fill="#DFF5EE" />

                {/* Medical Cross on Front of Bag */}
                <rect x="36" y="38" width="8" height="24" rx="2" fill="#087F68" />
                <rect x="28" y="46" width="24" height="8" rx="2" fill="#087F68" />

                {/* Verification Stamp Badge on Bag */}
                <circle cx="56" cy="66" r="7" fill="#10B981" />
                <path d="M53 66 L55 68 L59 64" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </motion.g>

            {/* 2. MEDICINE BOTTLE SLIDING INTO BAG */}
            <motion.g
              animate={{
                y: [-6, 6, -6],
                rotate: [-8, 4, -8]
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "140px 105px" }}
            >
              <g transform="translate(120, 80)">
                <rect x="0" y="8" width="22" height="34" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
                <rect x="5" y="2" width="12" height="6" rx="2" fill="#0284C7" />
                <rect x="4" y="18" width="14" height="12" rx="1" fill="#BAE6FD" />
              </g>
            </motion.g>

            {/* 3. DISPATCH 5 ORDERS BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#DFF5EE" />
                <path d="M11 17 L12.5 18.5 L15.5 15" stroke="#087F68" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  DISPATCH: 5 ORDERS
                </text>
                <text x="24" y="25" textAnchor="start" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  1 Pending · 1 Processing
                </text>
              </g>
            </motion.g>

            {/* 4. READY FOR PICKUP BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  READY FOR PICKUP
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Sealed & Barcoded
                </text>
              </g>
            </motion.g>

            {/* 5. FLOATING CAPSULE (Right Lower) */}
            <motion.g
              animate={{
                y: [4, -4, 4],
                rotate: [15, -15, 15]
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              style={{ transformOrigin: "265px 95px" }}
            >
              <g transform="translate(258, 88)">
                <path d="M0 12 V6 A6 6 0 0 1 12 6 V12 Z" fill="#087F68" />
                <path d="M0 12 H12 V18 A6 6 0 0 1 0 18 Z" fill="#FFFFFF" />
                <rect x="0" y="0" width="12" height="24" rx="6" stroke="#087F68" strokeWidth="1" fill="none" />
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
