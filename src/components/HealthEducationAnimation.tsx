import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function HealthEducationAnimation() {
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
            <GraduationCap size={14} className="text-emerald-700" />
            <span>{t("Essential Medical Knowledge for Non-Doctors")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Life-Saving First Aid & WHO Pediatric Vaccination Protocols", "জীবনরক্ষাকারী প্রাথমিক চিকিৎসা ও টিকাদান নির্দেশিকা")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Interactive guide to CPR compressions, Heimlich choking relief, cranial dressings, and age-based baby vaccination dosages.", "সিপিআর কৌশল, জরুরি প্রাথমিক চিকিৎসা এবং শিশুর বয়সভিত্তিক টিকাদানের সময়সূচি।")}
          </p>
        </div>

        {/* Center / Right Animated First Aid Kit, CPR Heartbeat & Vaccine Syringe SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="185" cy="126" rx="150" ry="8" fill="#CFECE3" />

            {/* 1. PULSING CPR HEART WITH RHYTHM RING */}
            <g transform="translate(38, 28)">
              {/* Outer Pulse Wave */}
              <motion.circle
                cx="30"
                cy="30"
                r="22"
                stroke="#E11D48"
                strokeWidth="1.5"
                fill="none"
                animate={{ r: [22, 45], opacity: [0.7, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />

              {/* Heart SVG Path */}
              <motion.path
                d="M30 46 C15 36, 12 20, 22 14 C28 10, 30 16, 30 16 C30 16, 32 10, 38 14 C48 20, 45 36, 30 46 Z"
                fill="#E11D48"
                animate={{ scale: [1, 1.16, 1] }}
                transition={{ duration: 1.0, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "30px 28px" }}
              />

              {/* CPR BPM Tag */}
              <rect x="5" y="58" width="50" height="16" rx="5" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.2" />
              <text x="30" y="69.5" textAnchor="middle" fill="#E11D48" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                110 BPM
              </text>
            </g>

            {/* 2. FIRST AID TRAUMA KIT (Center) */}
            <motion.g
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "166px 75px" }}
            >
              <g transform="translate(128, 36)">
                {/* Kit Handle */}
                <path d="M28 12 L28 4 L48 4 L48 12" stroke="#087F68" strokeWidth="3" fill="none" strokeLinecap="round" />

                {/* Kit Body */}
                <rect x="0" y="12" width="76" height="56" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />

                {/* Kit Top Flap / Latch Line */}
                <line x1="0" y1="28" x2="76" y2="28" stroke="#087F68" strokeWidth="1.5" />
                <rect x="33" y="24" width="10" height="8" rx="2" fill="#DFF5EE" stroke="#087F68" strokeWidth="1" />

                {/* Medical Red Cross on Front */}
                <rect x="34" y="36" width="8" height="24" rx="2" fill="#E11D48" />
                <rect x="26" y="44" width="24" height="8" rx="2" fill="#E11D48" />
              </g>
            </motion.g>

            {/* 3. PEDIATRIC VACCINE SYRINGE WITH DROPLET (Right) */}
            <g transform="translate(232, 6)">
              <motion.g
                animate={{
                  y: [-3, 3, -3],
                  rotate: [-18, -12, -18]
                }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "40px 50px", transformBox: "fill-box" }}
              >
                {/* Syringe Needle */}
                <line x1="0" y1="50" x2="16" y2="50" stroke="#94A3B8" strokeWidth="1.5" />

                {/* Syringe Barrel */}
                <rect x="16" y="42" width="46" height="16" rx="3" fill="#FFFFFF" stroke="#087F68" strokeWidth="2" />
                {/* Liquid Vaccine Inside */}
                <rect x="20" y="44" width="28" height="12" rx="2" fill="#A7F3D0" />

                {/* Volume Measure Marks */}
                <line x1="26" y1="42" x2="26" y2="46" stroke="#087F68" strokeWidth="1" />
                <line x1="32" y1="42" x2="32" y2="48" stroke="#087F68" strokeWidth="1" />
                <line x1="38" y1="42" x2="38" y2="46" stroke="#087F68" strokeWidth="1" />
                <line x1="44" y1="42" x2="44" y2="48" stroke="#087F68" strokeWidth="1" />

                {/* Syringe Plunger Shaft */}
                <rect x="62" y="48" width="16" height="4" fill="#087F68" />
                <rect x="76" y="43" width="4" height="14" rx="1.5" fill="#087F68" />

                {/* Falling Vaccine Droplet */}
                <motion.circle
                  cx="-6"
                  cy="50"
                  r="2.5"
                  fill="#087F68"
                  animate={{
                    x: [-2, -14],
                    opacity: [1, 0]
                  }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeIn" }}
                />
              </motion.g>
            </g>

            {/* 4. WHO EPI IMMUNIZATION BADGE (Below Syringe) */}
            <g transform="translate(234, 84)">
              <rect x="0" y="0" width="76" height="30" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
              <text x="38" y="13.5" textAnchor="middle" fill="#087F68" fontSize="8" fontWeight="800" fontFamily="sans-serif">
                WHO EPI
              </text>
              <text x="38" y="23.5" textAnchor="middle" fill="#055B4B" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                0-15 MO DOSES
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
