import { motion } from "motion/react";
import { Package } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SupplierWarehouseInventoryAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F4F9F7] border border-[#CFEBE1] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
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
            <span>{t("Central Wholesale Pharmaceutical Depot", "কেন্দ্রীয় পাইকারি ওষুধ ডিপো")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("High-Bay Pallet Racks & Wholesale Carton Storage", "হাই-বে প্যালেট র‍্যাক ও পাইকারি কার্টন সংরক্ষণ")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Manage bulk medication stocks, minimum order quantities (MOQ), manufacturer lot barcodes, and DGDA certified buffer reserves.", "বৃহৎ ওষুধের মজুত, সর্বনিম্ন অর্ডার পরিমাণ (MOQ), লট বারকোড এবং DGDA অনুমোদিত বাফার স্টক পরিচালনা।")}
          </p>
        </div>

        {/* Center / Right Animated High-Bay Racks, Pallets & Scanner SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#D2EFE5" />

            {/* 1. INDUSTRIAL HIGH-BAY WAREHOUSE RACK (Center) */}
            <g transform="translate(142, 34)">
              {/* Vertical Steel Uprights */}
              <rect x="0" y="4" width="6" height="84" rx="2" fill="#1E293B" />
              <rect x="94" y="4" width="6" height="84" rx="2" fill="#1E293B" />
              <rect x="47" y="4" width="6" height="84" rx="2" fill="#334155" />

              {/* Horizontal Heavy Beams */}
              <rect x="0" y="4" width="100" height="4" rx="1" fill="#F59E0B" />
              <rect x="0" y="44" width="100" height="4" rx="1" fill="#F59E0B" />
              <rect x="0" y="84" width="100" height="4" rx="1" fill="#F59E0B" />

              {/* TOP RACK PALLETS & CARTONS */}
              {/* Left Bay Carton (Beximco Napa) */}
              <rect x="8" y="16" width="36" height="26" rx="3" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.8" />
              <rect x="8" y="16" width="36" height="8" rx="2" fill="#087F68" />
              <line x1="14" y1="30" x2="38" y2="30" stroke="#087F68" strokeWidth="1.5" />
              <line x1="14" y1="36" x2="30" y2="36" stroke="#94A3B8" strokeWidth="1" />

              {/* Right Bay Carton (Square Seclo) */}
              <rect x="55" y="14" width="36" height="28" rx="3" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" />
              <rect x="55" y="14" width="12" height="28" rx="2" fill="#D97706" />
              <line x1="72" y1="24" x2="86" y2="24" stroke="#92400E" strokeWidth="1.5" />
              <line x1="72" y1="32" x2="82" y2="32" stroke="#92400E" strokeWidth="1" />

              {/* BOTTOM RACK PALLETS & CARTONS */}
              {/* Left Bay Heavy Pallet (IV Saline) */}
              <rect x="8" y="54" width="36" height="28" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
              <rect x="12" y="60" width="8" height="18" rx="2" fill="#BAE6FD" />
              <rect x="22" y="60" width="8" height="18" rx="2" fill="#BAE6FD" />
              <rect x="32" y="60" width="8" height="18" rx="2" fill="#BAE6FD" />

              {/* Right Bay Carton (Incepta Monas) */}
              <rect x="55" y="56" width="36" height="26" rx="3" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.8" />
              <circle cx="73" cy="69" r="6" fill="#DFF5EE" />
              <rect x="71" y="65" width="4" height="8" rx="1" fill="#087F68" />

              {/* Animated Laser Barcode Scanner Beam */}
              <motion.line
                x1="-4"
                y1="30"
                x2="104"
                y2="30"
                stroke="#10B981"
                strokeWidth="2.5"
                filter="drop-shadow(0 0 5px #10B981)"
                animate={{ y: [0, 48, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>

            {/* 2. DEPOT BUFFER 4800 CTN BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="128" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#DFF5EE" />
                <path d="M11 17 L12.5 18.5 L15.5 15" stroke="#087F68" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  DEPOT BUFFER: 4,800 CTN
                </text>
                <text x="24" y="25" textAnchor="start" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  6 Core SKUs · 1 Low Buffer
                </text>
              </g>
            </motion.g>

            {/* 3. DGDA SEAL 100% PASS BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  DGDA SEAL: 100% PASS
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Govt Quality Verified
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
