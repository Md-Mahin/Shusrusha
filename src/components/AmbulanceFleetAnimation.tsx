import { motion } from "motion/react";
import { Ambulance } from "lucide-react";

export default function AmbulanceFleetAnimation() {
  return (
    <div className="w-full bg-[#FFF1F2] border border-[#FECDD3] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#E11D48 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
            <Ambulance size={14} className="text-rose-600" />
            <span>Emergency Rapid Response & Critical Care</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            RapidResponse Unit 04 · ICU Fleet Command
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            Real-time GPS telemetry radar, paramedic dispatch readiness, hospital CCU bed synchronization, and 24/7 emergency dispatch.
          </p>
        </div>

        {/* Center / Right Animated ICU Ambulance, Sirens & Radar SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#FCE7F3" />

            {/* 1. CENTRAL ICU HIGH-ROOF AMBULANCE */}
            <g transform="translate(140, 59)">
              {/* Ambulance Main Boxy Body */}
              <rect x="0" y="10" width="68" height="46" rx="5" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />
              {/* Rear Door Line */}
              <line x1="16" y1="10" x2="16" y2="56" stroke="#E11D48" strokeWidth="1.5" />

              {/* Red Medical Cross on Body */}
              <rect x="36" y="22" width="8" height="22" rx="2" fill="#E11D48" />
              <rect x="29" y="29" width="22" height="8" rx="2" fill="#E11D48" />

              {/* High-Roof Ambulance Cab */}
              <path
                d="M68 20 L86 20 L100 36 L100 56 L68 56 Z"
                fill="#FFFFFF"
                stroke="#E11D48"
                strokeWidth="2.5"
              />
              {/* Windshield */}
              <path
                d="M72 24 L84 24 L94 36 L72 36 Z"
                fill="#DFF5EE"
                stroke="#087F68"
                strokeWidth="1.2"
              />

              {/* Red Emergency Side Stripe */}
              <rect x="0" y="44" width="68" height="5" fill="#E11D48" />

              {/* Headlight */}
              <rect x="98" y="44" width="4" height="6" rx="2" fill="#FBBF24" />

              {/* Ambulance Wheels */}
              {/* Rear Wheel */}
              <g transform="translate(18, 56)">
                <circle cx="0" cy="0" r="10" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="#E5E7EB" />
              </g>
              {/* Front Wheel */}
              <g transform="translate(82, 56)">
                <circle cx="0" cy="0" r="10" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="#E5E7EB" />
              </g>

              {/* FLASHING RED & BLUE ROOF EMERGENCY LIGHTBAR */}
              <g transform="translate(56, 4)">
                {/* Roof Base */}
                <rect x="0" y="3" width="22" height="4" rx="1.5" fill="#1F2937" />
                {/* Red Strobe */}
                <motion.rect
                  x="1"
                  y="0"
                  width="9"
                  height="5"
                  rx="2"
                  fill="#E11D48"
                  animate={{
                    opacity: [1, 0.2, 1],
                    scale: [1.15, 0.95, 1.15]
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Blue Strobe */}
                <motion.rect
                  x="12"
                  y="0"
                  width="9"
                  height="5"
                  rx="2"
                  fill="#2563EB"
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [0.95, 1.15, 0.95]
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </g>

              {/* Headlight Ambient Beam */}
              <polygon points="102,47 132,36 132,58" fill="url(#ambulance-headlight)" opacity="0.65" />
            </g>

            {/* 2. DISPATCH UNIT-04 ICU BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 42)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#FFE4E6" />
                <circle cx="13" cy="17" r="2.5" fill="#E11D48" />
                <text x="24" y="14.5" textAnchor="start" fill="#9F1239" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  DISPATCH: UNIT-04 ICU
                </text>
                <text x="24" y="25" textAnchor="start" fill="#BE123C" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  ALS Life Support Onboard
                </text>
              </g>
            </motion.g>

            {/* 3. RADAR DHANMONDI 27 BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 42)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  RADAR: DHANMONDI 27
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Station Standby Ready
                </text>
              </g>
            </motion.g>

            {/* Definitions */}
            <defs>
              <linearGradient id="ambulance-headlight" x1="102" y1="47" x2="132" y2="47" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24" stopOpacity="0.85" />
                <stop offset="1" stopColor="#FBBF24" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
