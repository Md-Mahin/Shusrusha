import { motion } from "motion/react";
import { Coins } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function DonationCoinAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F4FAF8] border border-[#D5EAE2] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "radial-gradient(#087F68 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFF5EE] text-[#087F68] text-xs font-bold">
            <Coins size={14} className="text-[#087F68]" />
            <span>{t("Emergency Medical Crowdfunding", "জরুরি চিকিৎসা তহবিল")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Direct Hospital-Settled Medical Donations", "হাসপাতাল যাচাইকৃত সরাসরি চিকিৎসা অনুদান")}
          </h3>
          <p className="text-xs text-gray-500 max-w-md">
            {t("100% of community contributions go directly to verified hospital accounts for critical surgeries, chemotherapy, and ICU bed allocations.", "সকল অনুদান সরাসরি হাসপাতালের যাচাইকৃত অ্যাকাউন্টে রোগীর চিকিৎসার জন্য পৌঁছে যায়।")}
          </p>
        </div>

        {/* Center / Right Animated Bank & Dropping Coins SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 360 140"
            className="w-full max-w-[340px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="180" cy="126" rx="90" ry="8" fill="#D5EAE2" />

            {/* Glowing impact rings from bank */}
            <motion.circle
              cx="180"
              cy="65"
              r="25"
              stroke="#087F68"
              strokeWidth="2"
              fill="none"
              animate={{ r: [25, 55], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />

            {/* THE BANK / VAULT BUILDING */}
            <motion.g
              animate={{ scale: [1, 1.025, 1], y: [0, -1.5, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "180px 120px" }}
            >
              {/* Base plinth */}
              <rect x="110" y="112" width="140" height="12" rx="3" fill="#B1B7C2" />
              <rect x="118" y="104" width="124" height="8" rx="2" fill="#DFF5EE" />

              {/* Bank Body */}
              <rect x="124" y="60" width="112" height="44" rx="4" fill="#FFFFFF" stroke="#087F68" strokeWidth="2.5" />

              {/* Classical Pillars */}
              <rect x="134" y="62" width="12" height="42" rx="2" fill="#DFF5EE" />
              <rect x="156" y="62" width="12" height="42" rx="2" fill="#DFF5EE" />
              <rect x="192" y="62" width="12" height="42" rx="2" fill="#DFF5EE" />
              <rect x="214" y="62" width="12" height="42" rx="2" fill="#DFF5EE" />

              {/* Bank Doorway */}
              <rect x="171" y="74" width="18" height="30" rx="3" fill="#087F68" />
              <circle cx="184" cy="88" r="1.5" fill="#FFFFFF" />

              {/* Roof Arch / Pediment */}
              <path d="M112 60 L180 32 L248 60 Z" fill="#087F68" />
              <path d="M124 57 L180 36 L236 57 Z" fill="#DFF5EE" />

              {/* Medical Cross on Roof */}
              <rect x="177" y="42" width="6" height="12" rx="1" fill="#087F68" />
              <rect x="174" y="45" width="12" height="6" rx="1" fill="#087F68" />

              {/* Coin Slot on Roof Apex */}
              <rect x="170" y="29" width="20" height="3.5" rx="1.5" fill="#172D2A" />
            </motion.g>

            {/* FALLING COIN 1 (Primary Dropping Coin) */}
            <motion.g
              animate={{
                y: [-25, 32],
                opacity: [0, 1, 1, 0],
                rotateX: [0, 180, 360]
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeIn",
                times: [0, 0.2, 0.85, 1]
              }}
            >
              <circle cx="180" cy="5" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
              <circle cx="180" cy="5" r="7.5" fill="#FBBF24" />
              <text
                x="180"
                y="8"
                fontSize="8"
                fontWeight="bold"
                fill="#B45309"
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                ৳
              </text>
            </motion.g>

            {/* FALLING COIN 2 (Staggered Dropping Coin) */}
            <motion.g
              animate={{
                y: [-25, 32],
                opacity: [0, 1, 1, 0],
                rotateY: [0, 180, 360]
              }}
              transition={{
                duration: 1.8,
                delay: 0.9,
                repeat: Infinity,
                ease: "easeIn",
                times: [0, 0.2, 0.85, 1]
              }}
            >
              <circle cx="180" cy="5" r="8.5" fill="#087F68" stroke="#055B4B" strokeWidth="1.5" />
              <circle cx="180" cy="5" r="6" fill="#DFF5EE" />
              <text
                x="180"
                y="8"
                fontSize="7"
                fontWeight="black"
                fill="#087F68"
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                ৳
              </text>
            </motion.g>

            {/* Sparkles radiating from bank upon deposit */}
            <motion.g
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.3, 0.6] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.7 }}
              style={{ transformOrigin: "160px 45px" }}
            >
              <path d="M160 40 L162 44 L166 45 L162 46 L160 50 L158 46 L154 45 L158 44 Z" fill="#F59E0B" />
            </motion.g>

            <motion.g
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.4, 0.6] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 1.4 }}
              style={{ transformOrigin: "200px 42px" }}
            >
              <path d="M200 38 L202 41 L205 42 L202 43 L200 46 L198 43 L195 42 L198 41 Z" fill="#087F68" />
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
