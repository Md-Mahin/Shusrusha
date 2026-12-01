import { motion } from "motion/react";
import { FileText } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function DoctorPrescriptionsAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F0FAF7] border border-[#C6EFE0] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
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
            <FileText size={14} className="text-[#087F68]" />
            <span>{t("Digital Prescription Suite & Drug Safety", "ডিজিটাল প্রেসক্রিপশন ও ওষুধ নিরাপত্তা")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("E-Prescription & Pharmacy Dispatch Generator", "ই-প্রেসক্রিপশন ও ফার্মেসি ডিসপ্যাচ জেনারেটর")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Tamper-proof digital signatures, automated contraindication checks, standard dosage calculators, and instant dispensary order routing.", "নিরাপদ ডিজিটাল স্বাক্ষর, স্বয়ংক্রিয় ওষুধের প্রতিক্রিয়া যাচাই, ডোজ হিসাব ও সরাসরি ডিসপেনসারিতে অর্ডার প্রেরণ।")}
          </p>
        </div>

        {/* Center / Right Animated Rx Pad, Digital Fountain Pen & Dispatch SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#CEEFE4" />

            {/* 1. CENTRAL E-PRESCRIPTION SHEET */}
            <g transform="translate(145, 20)">
              {/* Rx Sheet Board */}
              <rect x="0" y="4" width="88" height="96" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />

              {/* Rx Top Header Bar */}
              <rect x="0" y="4" width="88" height="16" rx="4" fill="#087F68" />
              <text x="44" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                SHUSRUSHA CLINICAL Rx
              </text>

              {/* Latin Rx Symbol */}
              <g transform="translate(10, 24)">
                <text x="0" y="16" fill="#087F68" fontSize="16" fontWeight="900" fontFamily="serif">
                  ℞
                </text>
              </g>

              {/* Prescribed Drug Rows */}
              <g transform="translate(28, 28)">
                <rect x="0" y="0" width="46" height="4" rx="2" fill="#087F68" />
                <rect x="0" y="6" width="32" height="3" rx="1.5" fill="#93C5FD" />
              </g>

              <g transform="translate(12, 48)">
                <line x1="0" y1="0" x2="64" y2="0" stroke="#E2E8F0" strokeWidth="1" />
                <rect x="0" y="6" width="48" height="3.5" rx="1.5" fill="#087F68" />
                <rect x="0" y="12" width="28" height="3" rx="1.5" fill="#CBD5E1" />
              </g>

              {/* Animated Doctor Signature Line */}
              <motion.path
                d="M12 76 C18 72, 22 80, 28 74 C34 70, 38 78, 48 72 C54 70, 60 74, 68 71"
                stroke="#087F68"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                animate={{ pathLength: [0.2, 1, 0.2] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Official Verified Stamp Badge */}
              <circle cx="66" cy="80" r="9" fill="#EFFDF5" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 2" />
              <path d="M62 80 L65 83 L70 77" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* 2. DIGITAL FOUNTAIN STYLUS PEN (Drawing Signature) */}
            <motion.g
              animate={{
                x: [-3, 8, -3],
                y: [-2, 4, -2],
                rotate: [-25, -15, -25]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "215px 95px" }}
            >
              <g transform="translate(195, 70)">
                {/* Pen Nib */}
                <polygon points="12,28 16,36 20,28" fill="#F59E0B" />
                <line x1="16" y1="28" x2="16" y2="35" stroke="#172D2A" strokeWidth="0.5" />
                {/* Pen Body */}
                <rect x="12" y="4" width="8" height="24" rx="2" fill="#087F68" />
                <rect x="11" y="24" width="10" height="4" rx="1" fill="#F59E0B" />
              </g>
            </motion.g>

            {/* 3. CERTIFIED Rx SIGN BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#DFF5EE" />
                <path d="M11 17 L12.5 18.5 L15.5 15" stroke="#087F68" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  CERTIFIED Rx SIGN
                </text>
                <text x="24" y="25" textAnchor="start" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  BMDC Reg: A-74190
                </text>
              </g>
            </motion.g>

            {/* 4. DISPENSARY SYNC OK BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  DISPENSARY SYNC: OK
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Routed to Model Pharmacy
                </text>
              </g>
            </motion.g>

            {/* 5. FLOATING CAPSULE / TABLET (Right Lower) */}
            <motion.g
              animate={{
                y: [-4, 6, -4],
                rotate: [20, -10, 20]
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "275px 95px" }}
            >
              <g transform="translate(268, 88)">
                <rect x="0" y="0" width="12" height="22" rx="6" fill="#F59E0B" />
                <rect x="0" y="11" width="12" height="11" rx="6" fill="#E11D48" />
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
