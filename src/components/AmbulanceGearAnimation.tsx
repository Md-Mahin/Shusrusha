import { motion } from "motion/react";
import { Gauge } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function AmbulanceGearAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#059669 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <Gauge size={14} className="text-emerald-700" />
            <span>{t("Emergency Life Support & O2 Calibration", "জরুরি লাইফ সাপোর্ট ও O2 ক্যালিব্রেশন")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Ambulance Critical Gear & Oxygen Manifold", "অ্যাম্বুলেন্সের জরুরি সরঞ্জাম ও অক্সিজেন ম্যানিফোল্ড")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Continuous cylinder pressure monitoring (1450 PSI), automated ALS ventilator testing, defibrillator battery checks, and sanitization verification.", "সার্বক্ষণিক সিলিন্ডার চাপ পর্যবেক্ষণ (1450 PSI), ALS ভেন্টিলেটর পরীক্ষা, ডিফিব্রিলেটর ব্যাটারি ও জীবাণুমুক্তকরণ যাচাই।")}
          </p>
        </div>

        {/* Center / Right Animated O2 Cylinder, Pressure Gauge & Defibrillator SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#D1FAE5" />

            {/* 1. MEDICAL O2 CYLINDER TANK (Center-Left) */}
            <g transform="translate(142, 38)">
              {/* Cylinder Valve / Top Manifold */}
              <rect x="10" y="2" width="12" height="8" rx="2" fill="#047857" stroke="#065F46" strokeWidth="1.2" />
              <rect x="8" y="10" width="16" height="4" rx="1.5" fill="#10B981" />

              {/* Tank Body */}
              <rect x="4" y="14" width="24" height="74" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
              {/* Green O2 Collar Stripe */}
              <rect x="4" y="14" width="24" height="20" rx="6" fill="#10B981" />
              <text x="16" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="900" fontFamily="sans-serif">
                O₂
              </text>
              <line x1="8" y1="52" x2="24" y2="52" stroke="#D1FAE5" strokeWidth="2" />
              <line x1="8" y1="62" x2="24" y2="62" stroke="#D1FAE5" strokeWidth="2" />
            </g>

            {/* 2. CIRCULAR PRESSURE DIAL & FLOWMETER (Center-Right) */}
            <g transform="translate(174, 42)">
              {/* Dial Body */}
              <circle cx="36" cy="36" r="28" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
              <circle cx="36" cy="36" r="23" fill="#F0FDF4" />

              {/* Dial Scale Tick Marks */}
              <line x1="36" y1="17" x2="36" y2="21" stroke="#059669" strokeWidth="1.5" />
              <line x1="55" y1="36" x2="51" y2="36" stroke="#059669" strokeWidth="1.5" />
              <line x1="17" y1="36" x2="21" y2="36" stroke="#059669" strokeWidth="1.5" />

              {/* Needle Gauge (Pulsing around center 36,36) */}
              <g transform="translate(36, 36)">
                <motion.g
                  animate={{ rotate: [-8, 6, -8] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "50% 50%", transformBox: "fill-box" }}
                >
                  <circle cx="0" cy="0" r="14" fill="transparent" />
                  <line
                    x1="0"
                    y1="0"
                    x2="12"
                    y2="-12"
                    stroke="#E11D48"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.g>
              </g>
              <circle cx="36" cy="36" r="3" fill="#172D2A" />

              {/* 1450 PSI Label */}
              <text x="36" y="47" textAnchor="middle" fill="#065F46" fontSize="7" fontWeight="900" fontFamily="sans-serif">
                1450 PSI
              </text>
            </g>

            {/* 3. O2 CYLINDER 1450 PSI BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(6, 48)">
                <rect x="0" y="0" width="130" height="34" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
                <circle cx="11" cy="17" r="4.8" fill="#D1FAE5" />
                <circle cx="11" cy="17" r="2.3" fill="#059669" />
                <text x="20" y="14.5" textAnchor="start" fill="#065F46" fontSize="6.7" fontWeight="900" fontFamily="sans-serif">
                  O2 CYLINDER: 1450 PSI
                </text>
                <text x="20" y="25" textAnchor="start" fill="#047857" fontSize="6.2" fontWeight="700" fontFamily="sans-serif">
                  88% Full · Dual Manifold
                </text>
              </g>
            </motion.g>

            {/* 4. ALS VENTILATOR 100% BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(246, 45)">
                <rect x="0" y="0" width="128" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="11" cy="17" r="5.5" fill="#ECFDF5" />
                <path d="M8.5 17 L10.5 19 L14 15" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="20" y="14.5" textAnchor="start" fill="#065F46" fontSize="6.7" fontWeight="900" fontFamily="sans-serif">
                  ALS VENTILATOR: 100%
                </text>
                <text x="20" y="25" textAnchor="start" fill="#047857" fontSize="6.2" fontWeight="700" fontFamily="sans-serif">
                  Certified Pre-Shift Pass
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
