import { motion } from "motion/react";
import { Bot } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function AIAssistantAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FAF5FF] border border-[#E9D5FF] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#9333EA 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold">
            <Bot size={14} className="text-purple-600" />
            <span>{t("Gemini AI Clinical Diagnostic Co-Pilot", "জেমিনি এআই ক্লিনিক্যাল সহায়ক")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Intelligent Symptom Triage & Drug Interaction AI", "স্মার্ট উপসর্গ বিশ্লেষণ ও ওষুধের প্রতিক্রিয়া যাচাই")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Ask health questions in Bangla or English, decode diagnostic blood panels, and check prescription contraindications before consulting your doctor.", "বাংলা বা ইংরেজিতে স্বাস্থ্য প্রশ্ন করুন, রক্ত পরীক্ষার রিপোর্ট বুঝুন এবং ওষুধের প্রতিক্রিয়া যাচাই করুন।")}
          </p>
        </div>

        {/* Center / Right Animated AI Bot, Neural Waves & Audio Frequency SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#F3E8FF" />

            {/* 1. NEURAL GLOW RINGS (AI Processing Aura) */}
            <motion.circle
              cx="190"
              cy="65"
              r="35"
              stroke="#C084FC"
              strokeWidth="2"
              fill="none"
              animate={{ r: [35, 65], opacity: [0.7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.circle
              cx="190"
              cy="65"
              r="25"
              stroke="#A855F7"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [25, 55], opacity: [0.8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
            />

            {/* 2. CENTRAL AI CLINICAL BOT AVATAR (Hovering) */}
            <motion.g
              animate={{
                y: [-4, 4, -4],
                rotate: [-1, 1, -1]
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "190px 65px" }}
            >
              <g transform="translate(155, 30)">
                {/* Bot Head / Pod */}
                <rect x="10" y="10" width="50" height="44" rx="16" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2.5" />

                {/* Stethoscope around Bot Neck */}
                <path
                  d="M15 32 C15 48, 55 48, 55 32"
                  stroke="#7E22CE"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="35" cy="48" r="4.5" fill="#087F68" stroke="#FFFFFF" strokeWidth="1.5" />

                {/* Visor / Face Screen */}
                <rect x="16" y="16" width="38" height="20" rx="8" fill="#1E1B4B" />

                {/* Friendly Animated Glowing Eyes / Visor Line */}
                <motion.g
                  animate={{ scaleY: [1, 0.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, times: [0, 0.05, 0.1] }}
                  style={{ transformOrigin: "35px 26px" }}
                >
                  <ellipse cx="27" cy="26" rx="4" ry="4.5" fill="#A855F7" />
                  <ellipse cx="43" cy="26" rx="4" ry="4.5" fill="#A855F7" />
                  <circle cx="28" cy="25" r="1.5" fill="#FFFFFF" />
                  <circle cx="44" cy="25" r="1.5" fill="#FFFFFF" />
                </motion.g>

                {/* Top Antenna & Signal Light */}
                <line x1="35" y1="10" x2="35" y2="2" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" />
                <motion.circle
                  cx="35"
                  cy="2"
                  r="3.5"
                  fill="#EC4899"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
              </g>
            </motion.g>

            {/* 3. AUDIO FREQUENCY / VOICE SOUNDWAVES (Left) */}
            <g transform="translate(60, 50)">
              {/* Bar 1 */}
              <motion.line
                x1="0"
                y1="30"
                x2="0"
                y2="10"
                stroke="#A855F7"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y1: [30, 24, 30], y2: [10, 16, 10] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Bar 2 */}
              <motion.line
                x1="8"
                y1="36"
                x2="8"
                y2="4"
                stroke="#9333EA"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y1: [36, 26, 36], y2: [4, 14, 4] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
              />
              {/* Bar 3 */}
              <motion.line
                x1="16"
                y1="40"
                x2="16"
                y2="0"
                stroke="#C084FC"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y1: [40, 28, 40], y2: [0, 12, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              />
              {/* Bar 4 */}
              <motion.line
                x1="24"
                y1="34"
                x2="24"
                y2="6"
                stroke="#9333EA"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y1: [34, 25, 34], y2: [6, 15, 6] }}
                transition={{ duration: 0.85, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
              />
              {/* Bar 5 */}
              <motion.line
                x1="32"
                y1="28"
                x2="32"
                y2="12"
                stroke="#A855F7"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ y1: [28, 22, 28], y2: [12, 18, 12] }}
                transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut", delay: 0.05 }}
              />
            </g>

            {/* 4. GEMINI 4-POINT SPARKLE STARS (Rotating) */}
            <motion.g
              animate={{ rotate: [0, 180, 360], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "260px 52px" }}
            >
              <g transform="translate(250, 42)">
                <path
                  d="M10 0 C10 6, 14 10, 20 10 C14 10, 10 14, 10 20 C10 14, 6 10, 0 10 C6 10, 10 6, 10 0 Z"
                  fill="#9333EA"
                />
              </g>
            </motion.g>

            {/* Mini Sparkle */}
            <motion.g
              animate={{ rotate: [360, 180, 0], scale: [0.8, 1.15, 0.8] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "318px 79px" }}
            >
              <g transform="translate(311, 72)">
                <path
                  d="M7 0 C7 4, 10 7, 14 7 C10 7, 7 10, 7 14 C7 10, 4 7, 0 7 C4 7, 7 4, 7 0 Z"
                  fill="#C084FC"
                />
              </g>
            </motion.g>

            {/* 5. DIAGNOSTIC TRIAGE BADGE (Right) */}
            <g transform="translate(274, 34)">
              <rect x="0" y="0" width="88" height="26" rx="8" fill="#FFFFFF" stroke="#9333EA" strokeWidth="1.5" />
              <text x="44" y="17" textAnchor="middle" fill="#7E22CE" fontSize="8.5" fontWeight="900" fontFamily="sans-serif">
                98% TRIAGE
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
