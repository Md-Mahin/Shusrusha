import { motion } from "motion/react";
import { ClipboardList } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SupplierRequestsAnimation() {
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
            <ClipboardList size={14} className="text-[#087F68]" />
            <span>{t("B2B Procurement Queue & Order Dispatch", "বিটুবি ক্রয়াদেশ সারি ও অর্ডার প্রেরণ")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Pharmacy Restock Inbound & Wholesale Dispatch", "ফার্মেসি রিস্টক অনুরোধ ও পাইকারি প্রেরণ")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Review wholesale restock requisitions from retail model pharmacies, verify depot carton allocation, and trigger batch shipping logistics.", "মডেল ফার্মেসিগুলোর রিস্টক অনুরোধ পর্যালোচনা, ডিপো কার্টন বরাদ্দ যাচাই ও ব্যাচ প্রেরণ পরিচালনা।")}
          </p>
        </div>

        {/* Center / Right Animated Order Clipboard, Stamp & Pallet Truck SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#D2EFE5" />

            {/* 1. CENTRAL B2B PROCUREMENT ORDER SHEET */}
            <g transform="translate(142, 22)">
              {/* Clipboard Base */}
              <rect x="0" y="6" width="86" height="92" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />
              {/* Top Clamp Bar */}
              <rect x="22" y="2" width="42" height="10" rx="3" fill="#087F68" stroke="#055B4B" strokeWidth="1.5" />
              <circle cx="43" cy="7" r="2" fill="#FFFFFF" />

              {/* Order Number Header */}
              <rect x="12" y="20" width="38" height="4" rx="2" fill="#087F68" />
              <rect x="54" y="20" width="20" height="4" rx="2" fill="#93C5FD" />

              {/* Pharmacy Row */}
              <line x1="12" y1="32" x2="74" y2="32" stroke="#E2E8F0" strokeWidth="1" />
              <rect x="12" y="38" width="44" height="3" rx="1.5" fill="#172D2A" />
              <rect x="60" y="38" width="14" height="3" rx="1.5" fill="#10B981" />

              {/* Drug Rows */}
              <line x1="12" y1="48" x2="74" y2="48" stroke="#E2E8F0" strokeWidth="1" />
              <rect x="12" y="54" width="32" height="3" rx="1.5" fill="#64748B" />
              <rect x="12" y="62" width="24" height="3" rx="1.5" fill="#64748B" />

              {/* Dynamic Approval Stamp */}
              <motion.g
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.85, 1, 0.85]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "60px 76px" }}
              >
                <circle cx="60" cy="76" r="11" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" strokeDasharray="3 2" />
                <path d="M55 76 L58 79 L66 72" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>
            </g>

            {/* 2. FORKLIFT / PALLET CRATE (Transferring bulk goods) */}
            <motion.g
              animate={{
                x: [-2, 4, -2],
                y: [-1, 2, -1]
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "105px 105px" }}
            >
              <g transform="translate(90, 84)">
                {/* Pallet Base */}
                <rect x="0" y="34" width="32" height="5" rx="1.5" fill="#B45309" />
                {/* Stacked Bulk Box 1 */}
                <rect x="2" y="16" width="28" height="18" rx="2" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
                <line x1="2" y1="25" x2="30" y2="25" stroke="#D97706" strokeWidth="1" />
                {/* Stacked Bulk Box 2 */}
                <rect x="6" y="2" width="20" height="14" rx="2" fill="#DFF5EE" stroke="#087F68" strokeWidth="1.5" />
              </g>
            </motion.g>

            {/* 3. B2B QUEUE 4 ACTIVE BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#DFF5EE" />
                <circle cx="13" cy="17" r="2.5" fill="#087F68" />
                <text x="24" y="14.5" textAnchor="start" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  B2B QUEUE: 4 ACTIVE
                </text>
                <text x="24" y="25" textAnchor="start" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  2 Pending · 2 Accepted
                </text>
              </g>
            </motion.g>

            {/* 4. STATUS DISPATCH READY BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  STATUS: DISPATCH READY
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Verified Depot Lot Allocated
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
