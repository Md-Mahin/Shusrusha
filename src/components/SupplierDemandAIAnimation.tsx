import { motion } from "motion/react";
import { BrainCircuit } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SupplierDemandAIAnimation() {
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">
            <BrainCircuit size={14} className="text-purple-600" />
            <span>{t("Epidemiological Predictive Engine", "রোগতাত্ত্বিক পূর্বাভাস ইঞ্জিন")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Gemini AI Demand Forecast & Outbreak Modeling", "Gemini AI চাহিদা পূর্বাভাস ও প্রাদুর্ভাব মডেলিং")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Machine learning projection of dengue IV fluid surges, winter asthma bronchodilator spikes, and automated wholesale stockout prevention.", "ডেঙ্গু IV স্যালাইন ও শীতকালীন হাঁপানির ওষুধের চাহিদা পূর্বাভাস এবং স্বয়ংক্রিয় স্টক-আউট প্রতিরোধ।")}
          </p>
        </div>

        {/* Center / Right Animated AI Surge Curve, Neural Nodes & Sparkles SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#F3E8FF" />

            {/* 1. CENTRAL PREDICTIVE SURGE GRAPH DISPLAY */}
            <g transform="translate(138, 20)">
              {/* Screen Base */}
              <rect x="0" y="4" width="104" height="82" rx="8" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2.5" />

              {/* Grid Lines */}
              <line x1="8" y1="24" x2="96" y2="24" stroke="#F3E8FF" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="8" y1="44" x2="96" y2="44" stroke="#F3E8FF" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="8" y1="64" x2="96" y2="64" stroke="#F3E8FF" strokeWidth="1" strokeDasharray="3 2" />

              {/* Area Gradient under Surge Curve */}
              <path
                d="M8 68 L24 64 L42 58 L62 46 L78 28 L96 16 L96 74 L8 74 Z"
                fill="url(#ai-surge-gradient)"
                opacity="0.25"
              />

              {/* Dynamic Upward Surge Curve */}
              <motion.path
                d="M8 68 L24 64 L42 58 L62 46 L78 28 L96 16"
                stroke="#9333EA"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={{ pathLength: [0.3, 1, 0.3] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Data Nodes along Curve */}
              <circle cx="24" cy="64" r="3" fill="#C084FC" />
              <circle cx="42" cy="58" r="3" fill="#C084FC" />
              <circle cx="62" cy="46" r="3" fill="#9333EA" />

              {/* Critical Peak Point */}
              <motion.circle
                cx="96"
                cy="16"
                r="4.5"
                fill="#E11D48"
                animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle cx="96" cy="16" r="2" fill="#FFFFFF" />

              {/* AI Confidence Meter Tag */}
              <rect x="8" y="70" width="46" height="12" rx="3" fill="#F3E8FF" />
              <text x="31" y="79" textAnchor="middle" fill="#7E22CE" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">
                94% CONFIDENCE
              </text>
            </g>

            {/* 2. GEMINI ROTATING 4-POINT SPARKLE STARS */}
            <motion.g
              animate={{ rotate: [0, 180, 360], scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "115px 45px" }}
            >
              <g transform="translate(105, 35)">
                <path
                  d="M10 0 C10 6, 14 10, 20 10 C14 10, 10 14, 10 20 C10 14, 6 10, 0 10 C6 10, 10 6, 10 0 Z"
                  fill="#9333EA"
                />
              </g>
            </motion.g>

            <motion.g
              animate={{ rotate: [360, 180, 0], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "265px 95px" }}
            >
              <g transform="translate(258, 88)">
                <path
                  d="M7 0 C7 4, 10 7, 14 7 C10 7, 7 10, 7 14 C7 10, 4 7, 0 7 C4 7, 7 4, 7 0 Z"
                  fill="#C084FC"
                />
              </g>
            </motion.g>

            {/* 3. AI PREDICT +145% SURGE BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#9333EA" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#F3E8FF" />
                <path d="M10 19 L13 14 L16 19" stroke="#9333EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#6B21A8" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  AI PREDICT: +145% SURGE
                </text>
                <text x="24" y="25" textAnchor="start" fill="#9333EA" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Dengue IV Saline Peak
                </text>
              </g>
            </motion.g>

            {/* 4. EPIDEMIC BUFFER READY BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#FEE2E2" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#E11D48" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#9F1239" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  EPIDEMIC BUFFER: READY
                </text>
                <text x="24" y="25" textAnchor="start" fill="#BE123C" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Pre-order 1,200 Cartons
                </text>
              </g>
            </motion.g>

            {/* Definitions */}
            <defs>
              <linearGradient id="ai-surge-gradient" x1="52" y1="16" x2="52" y2="74" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9333EA" stopOpacity="0.8" />
                <stop offset="1" stopColor="#9333EA" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
