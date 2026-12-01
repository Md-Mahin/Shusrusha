import { motion } from "motion/react";
import { FileText } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function MedicalRecordsAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F6F8FE] border border-[#D6E0FF] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#2563EB 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
            <FileText size={14} className="text-blue-600" />
            <span>{t("Encrypted Electronic Health Records (EHR)", "সুরক্ষিত ডিজিটাল মেডিকেল রেকর্ডস")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Smart Digital Medical Vault & Prescription Locker", "স্মার্ট ডিজিটাল মেডিকেল ভল্ট ও প্রেসক্রিপশন লকার")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Store diagnostic pathology tests, radiology imaging, doctor prescriptions, and lifetime immunization history with bank-grade encryption.", "প্যাথলজি টেস্ট, এক্স-রে রিপোর্ট, প্রেসক্রিপশন এবং টিকার ইতিহাস নিরাপদে সংরক্ষণ করুন।")}
          </p>
        </div>

        {/* Center / Right Animated Medical Clipboard, Stethoscope & Encrypted Shield SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#E2E8F8" />

            {/* 1. MEDICAL CLIPBOARD & SHUFFLING REPORT SHEETS */}
            <g transform="translate(90, 22)">
              {/* Wooden / Acrylic Clipboard Board */}
              <rect x="0" y="8" width="85" height="96" rx="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />

              {/* Back Page (Angled) */}
              <motion.g
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "42px 18px" }}
              >
                <rect x="6" y="14" width="73" height="85" rx="5" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
              </motion.g>

              {/* Front Main Medical Record Sheet */}
              <rect x="9" y="18" width="67" height="82" rx="4" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />

              {/* Sheet Header Lines */}
              <rect x="16" y="26" width="30" height="4" rx="2" fill="#2563EB" />
              <rect x="50" y="26" width="18" height="4" rx="2" fill="#93C5FD" />

              {/* Patient Info Row */}
              <line x1="16" y1="36" x2="68" y2="36" stroke="#E2E8F0" strokeWidth="2" />
              <line x1="16" y1="42" x2="55" y2="42" stroke="#E2E8F0" strokeWidth="2" />

              {/* Mini Diagnostic ECG Waveform on Sheet */}
              <path
                d="M16 54 L28 54 L32 46 L36 62 L40 50 L44 54 L68 54"
                stroke="#E11D48"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Blood Lab Values Bars */}
              <rect x="16" y="62" width="28" height="3" rx="1.5" fill="#3B82F6" />
              <rect x="16" y="68" width="38" height="3" rx="1.5" fill="#10B981" />
              <rect x="16" y="74" width="22" height="3" rx="1.5" fill="#F59E0B" />

              {/* Official Stamp Circle */}
              <circle cx="58" cy="74" r="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1" strokeDasharray="2 1.5" />
              <text x="58" y="76.5" textAnchor="middle" fill="#2563EB" fontSize="6" fontWeight="900" fontFamily="sans-serif">
                OK
              </text>

              {/* Top Metal Clip */}
              <rect x="25" y="4" width="35" height="12" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
              <circle cx="42" cy="10" r="2.5" fill="#FFFFFF" />
            </g>

            {/* 2. STETHOSCOPE OVERLAY (Gently Pulsing) */}
            <motion.g
              animate={{ rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "215px 40px" }}
            >
              <g transform="translate(195, 30)">
                {/* Rubber Tubing */}
                <path
                  d="M10 20 C25 20, 20 60, 40 60 C56 60, 58 46, 65 38"
                  stroke="#1E293B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Metallic Chestpiece / Diaphragm */}
                <circle cx="10" cy="20" r="11" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
                <circle cx="10" cy="20" r="7" fill="#087F68" />

                {/* Binaural Y-junction */}
                <circle cx="65" cy="38" r="2.6" fill="#475569" />

                {/* Left Binaural Arm & Earpiece */}
                <path
                  d="M65 38 C59 27, 56 16, 61 8 L66 9"
                  stroke="#64748B"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle cx="66" cy="9" r="2.2" fill="#1E293B" />

                {/* Right Binaural Arm & Earpiece */}
                <path
                  d="M65 38 C74 31, 82 22, 83 12 L78 11"
                  stroke="#64748B"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle cx="78" cy="11" r="2.2" fill="#1E293B" />
              </g>
            </motion.g>

            {/* 3. ENCRYPTION LOCK & VERIFIED SHIELD BADGE (Right) */}
            <g transform="translate(290, 42)">
              {/* Shield Body */}
              <motion.path
                d="M30 4 L56 14 C56 40, 30 52, 30 52 C30 52, 4 40, 4 14 Z"
                fill="#EFF6FF"
                stroke="#2563EB"
                strokeWidth="2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "30px 28px" }}
              />

              {/* Padlock Body inside Shield */}
              <g transform="translate(21, 20)">
                {/* Shackle */}
                <path d="M5 8 L5 4 C5 1.8 6.8 0 9 0 C11.2 0 13 1.8 13 4 L13 8" stroke="#1D4ED8" strokeWidth="2" fill="none" />
                {/* Lock Box */}
                <rect x="0" y="7" width="18" height="14" rx="3" fill="#2563EB" />
                {/* Keyhole */}
                <circle cx="9" cy="13" r="2" fill="#FFFFFF" />
                <rect x="8" y="14" width="2" height="3" fill="#FFFFFF" />
              </g>
            </g>

            {/* 4. FLOATING ENCRYPTED PARTICLES (Ascending with Fade) */}
            <motion.circle
              cx="55"
              cy="65"
              r="3.5"
              fill="#93C5FD"
              animate={{ y: [15, -20], opacity: [0, 0.8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.circle
              cx="75"
              cy="50"
              r="2.5"
              fill="#3B82F6"
              animate={{ y: [20, -15], opacity: [0, 0.9, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
            <motion.circle
              cx="285"
              cy="70"
              r="3"
              fill="#60A5FA"
              animate={{ y: [10, -25], opacity: [0, 0.85, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
