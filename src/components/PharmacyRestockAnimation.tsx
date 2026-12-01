import { motion } from "motion/react";
import { Truck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function PharmacyRestockAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FFFDF5] border border-[#FDE68A] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#D97706 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
            <Truck size={14} className="text-amber-600" />
            <span>{t("B2B Wholesale Supply Chain Logistics", "বিটুবি পাইকারি সরবরাহ চেইন")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Restock Orders & Manufacturer Replenishment", "রিস্টক অর্ডার ও কোম্পানি সরবরাহ")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Procure authentic medicine batches directly from licensed distributors, track transit dispatch ETAs, and automate wholesale reordering.", "অনুমোদিত ডিস্ট্রিবিউটর থেকে সরাসরি আসল ওষুধ সংগ্রহ, পরিবহনের সময় ট্র্যাকিং ও স্বয়ংক্রিয় রিঅর্ডার।")}
          </p>
        </div>

        {/* Center / Right Animated Delivery Truck, Pallet Crate & Logistics Hub SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#FEF3C7" />

            {/* 1. CENTRAL LOGISTICS DELIVERY VAN & CARGO CRATE */}
            <g transform="translate(142, 59)">
              {/* Truck Cargo Box */}
              <rect x="0" y="8" width="62" height="48" rx="5" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />
              {/* Cargo Door Lines */}
              <line x1="31" y1="8" x2="31" y2="56" stroke="#087F68" strokeWidth="1.5" />
              {/* Medical Cross on Truck */}
              <rect x="27" y="22" width="8" height="20" rx="2" fill="#087F68" />
              <rect x="21" y="28" width="20" height="8" rx="2" fill="#087F68" />

              {/* Truck Cabin */}
              <path
                d="M62 20 L84 20 L96 36 L96 56 L62 56 Z"
                fill="#087F68"
              />
              {/* Cabin Windshield Glass */}
              <path
                d="M66 24 L82 24 L91 36 L66 36 Z"
                fill="#DFF5EE"
              />
              {/* Cabin Headlight */}
              <rect x="94" y="44" width="4" height="6" rx="2" fill="#FBBF24" />

              {/* Rotating Truck Wheels */}
              {/* Rear Wheel */}
              <g transform="translate(16, 56)">
                <circle cx="0" cy="0" r="10" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="#E5E7EB" />
              </g>

              {/* Front Wheel */}
              <g transform="translate(78, 56)">
                <circle cx="0" cy="0" r="10" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="#E5E7EB" />
              </g>

              {/* Headlight Ambient Beam */}
              <polygon points="98,47 130,35 130,59" fill="url(#restock-headlight)" opacity="0.6" />
            </g>

            {/* 2. LOADING PALLET CRATE (Transferring to bay) */}
            <motion.g
              animate={{
                y: [-2, 3, -2],
                scale: [0.98, 1.02, 0.98]
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "112px 105px" }}
            >
              <g transform="translate(95, 87)">
                {/* Wooden Pallet Base */}
                <rect x="0" y="32" width="34" height="6" rx="1.5" fill="#B45309" stroke="#92400E" strokeWidth="1" />
                {/* Heavy Batch Crate */}
                <rect x="2" y="6" width="30" height="26" rx="3" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" />
                {/* Security Strapping Tape */}
                <line x1="2" y1="19" x2="32" y2="19" stroke="#D97706" strokeWidth="2" />
                <line x1="17" y1="6" x2="17" y2="32" stroke="#D97706" strokeWidth="2" />
                {/* Fragile Glass / Med Stamp */}
                <circle cx="17" cy="19" r="4" fill="#FFFFFF" />
                <circle cx="17" cy="19" r="2" fill="#D97706" />
              </g>
            </motion.g>

            {/* 3. B2B REPLENISH ACTIVE BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(6, 42)">
                <rect x="0" y="0" width="130" height="34" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
                <circle cx="11" cy="17" r="4.5" fill="#FEF3C7" />
                <circle cx="11" cy="17" r="2.3" fill="#D97706" />
                <text x="20" y="14.5" textAnchor="start" fill="#92400E" fontSize="6.7" fontWeight="900" fontFamily="sans-serif">
                  B2B REPLENISH: ACTIVE
                </text>
                <text x="20" y="25" textAnchor="start" fill="#B45309" fontSize="6.2" fontWeight="700" fontFamily="sans-serif">
                  Distributor Fleet Dispatched
                </text>
              </g>
            </motion.g>

            {/* 4. RESTOCK 4 ORDERS BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(246, 42)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#DFF5EE" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#087F68" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  RESTOCK: 4 ORDERS
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  1 Pending · 1 Approved
                </text>
              </g>
            </motion.g>

            {/* Definitions */}
            <defs>
              <linearGradient id="restock-headlight" x1="98" y1="47" x2="130" y2="47" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24" stopOpacity="0.8" />
                <stop offset="1" stopColor="#FBBF24" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
