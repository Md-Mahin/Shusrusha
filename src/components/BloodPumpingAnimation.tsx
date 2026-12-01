import { motion } from "motion/react";
import { Droplets } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function BloodPumpingAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FDF7F8] border border-[#FAD2D8] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "radial-gradient(#E11D48 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
            <Droplets size={14} className="text-rose-600" />
            <span>{t("Emergency Blood & Component Bank", "জরুরি ব্লাড ও কম্পোনেন্ট ব্যাংক")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Real-Time Donor Matcher & Blood Bag Tracker", "লাইভ রক্তদাতা অনুসন্ধান ও ব্লাড ব্যাগ ট্র্যাকার")}
          </h3>
          <p className="text-xs text-gray-500 max-w-md">
            {t("Instantly connect with verified volunteer donors and hospital blood banks across Dhaka (Whole Blood, Platelets PRP, and Fresh Frozen Plasma).", "ঢাকার যাচাইকৃত স্বেচ্ছাসেবী রক্তদাতা ও ব্লাড ব্যাংকের সাথে তাৎক্ষণিক সংযোগ।")}
          </p>
        </div>

        {/* Center / Right Animated Blood Pumping SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="128" rx="130" ry="7" fill="#F8D7DC" />

            {/* 1. PATIENT DONOR ARM & COUCH (Left) */}
            <g transform="translate(10, 30)">
              {/* Arm rest pillow */}
              <rect x="10" y="55" width="80" height="25" rx="8" fill="#DFF5EE" stroke="#087F68" strokeWidth="1.5" />

              {/* Patient Arm */}
              <rect x="0" y="45" width="85" height="18" rx="9" fill="#F9D7C2" />
              {/* Sleeve */}
              <rect x="0" y="42" width="30" height="24" rx="4" fill="#087F68" />
              {/* Tourniquet band */}
              <rect x="36" y="43" width="7" height="22" rx="2" fill="#E11D48" />

              {/* Cannula / Catheter needle & butterfly wing */}
              <rect x="58" y="52" width="10" height="4" rx="1.5" fill="#B1B7C2" />
              <rect x="55" y="49" width="6" height="10" rx="2" fill="#3B82F6" />
            </g>

            {/* 2. HEARTBEAT PULSING GLOW (Pumping indicator) */}
            <g transform="translate(145, 20)">
              <motion.circle
                cx="25"
                cy="25"
                r="18"
                fill="#FEE2E2"
                stroke="#E11D48"
                strokeWidth="1.5"
                animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "25px 25px" }}
              />
              {/* Mini ECG waveform inside pulse circle */}
              <path
                d="M12 25 L18 25 L21 16 L25 33 L28 22 L31 25 L38 25"
                stroke="#E11D48"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* 3. TRANSPARENT IV BLOOD TUBE (Connecting Arm to Blood Bag) */}
            <path
              d="M78 84 C110 84, 110 95, 150 95 C190 95, 210 50, 260 50"
              stroke="#FCE7EA"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            {/* Inner Tube Core */}
            <path
              d="M78 84 C110 84, 110 95, 150 95 C190 95, 210 50, 260 50"
              stroke="#B1B7C2"
              strokeWidth="2"
              strokeDasharray="3 3"
              strokeLinecap="round"
              fill="none"
            />

            {/* Animated Pumping Blood Drops moving along tube */}
            <motion.circle
              r="4.5"
              fill="#E11D48"
              animate={{
                cx: [78, 120, 160, 210, 260],
                cy: [84, 88, 95, 70, 50],
                opacity: [0, 1, 1, 1, 0]
              }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              r="4"
              fill="#BE123C"
              animate={{
                cx: [78, 120, 160, 210, 260],
                cy: [84, 88, 95, 70, 50],
                opacity: [0, 1, 1, 1, 0]
              }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: 0.8 }}
            />

            {/* 4. BLOOD COLLECTION BAG & SHAKER MIXER (Right) */}
            <g transform="translate(250, 20)">
              {/* Shaker / Scale Base */}
              <rect x="0" y="98" width="80" height="10" rx="3" fill="#B1B7C2" />
              <rect x="8" y="94" width="64" height="4" rx="1.5" fill="#DFF5EE" />

              {/* Gentle Rocking motion of blood bag */}
              <motion.g
                animate={{ rotate: [-2.5, 2.5, -2.5], y: [0, -1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "40px 10px" }}
              >
                {/* Hanging loop & tube inlet */}
                <path d="M35 10 L45 10 L40 0 Z" fill="#D5EAE2" />
                <rect x="38" y="5" width="4" height="10" rx="1" fill="#E11D48" />

                {/* Blood Bag Translucent Pouch */}
                <rect x="15" y="15" width="50" height="75" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />

                {/* Blood Level Fluid (Simulated filling with wavy pulse) */}
                <motion.path
                  d="M17 50 Q28 47 40 50 T63 50 L63 80 Q63 88 53 88 L27 88 Q17 88 17 80 Z"
                  fill="#E11D48"
                  animate={{
                    d: [
                      "M17 52 Q28 49 40 52 T63 52 L63 80 Q63 88 53 88 L27 88 Q17 88 17 80 Z",
                      "M17 48 Q28 51 40 48 T63 48 L63 80 Q63 88 53 88 L27 88 Q17 88 17 80 Z",
                      "M17 52 Q28 49 40 52 T63 52 L63 80 Q63 88 53 88 L27 88 Q17 88 17 80 Z"
                    ]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Blood Group Label Badge */}
                <rect x="18" y="22" width="44" height="21" rx="4" fill="#FDF2F4" stroke="#F43F5E" strokeWidth="1" />
                <text
                  x="40"
                  y="33.5"
                  fontSize="8.5"
                  fontWeight="900"
                  fill="#E11D48"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  O POS
                </text>
                <text
                  x="40"
                  y="40.5"
                  fontSize="5"
                  fontWeight="bold"
                  fill="#9F1239"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  450 mL CPD
                </text>
              </motion.g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
