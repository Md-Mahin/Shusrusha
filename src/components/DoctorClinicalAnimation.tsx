import { motion } from "motion/react";
import { Stethoscope } from "lucide-react";

export default function DoctorClinicalAnimation() {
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
            <Stethoscope size={14} className="text-[#087F68]" />
            <span>Outpatient Cardiology & Internal Medicine</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            Clinical Diagnostics & Real-Time Patient Vitals
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            Live telemetry monitoring, automated ECG rhythm analysis, multi-parameter vital signs verification, and active patient consultation queue.
          </p>
        </div>

        {/* Center / Right Animated Stethoscope, ECG Monitor & Vitals SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#D2EFE5" />

            {/* 1. CENTRAL ECG MONITOR SCREEN (Gently Pulsing) */}
            <g transform="translate(142, 22)">
              {/* Monitor Frame */}
              <rect x="0" y="4" width="96" height="74" rx="8" fill="#172D2A" stroke="#087F68" strokeWidth="2.5" />
              {/* Screen Inner Glass */}
              <rect x="4" y="8" width="88" height="66" rx="5" fill="#0C1B18" />

              {/* Grid Lines on Screen */}
              <line x1="4" y1="24" x2="92" y2="24" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.2" />
              <line x1="4" y1="40" x2="92" y2="40" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.2" />
              <line x1="4" y1="56" x2="92" y2="56" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.2" />
              <line x1="26" y1="8" x2="26" y2="74" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.2" />
              <line x1="48" y1="8" x2="48" y2="74" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.2" />
              <line x1="70" y1="8" x2="70" y2="74" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.2" />

              {/* Glowing Dynamic ECG Trace Waveform */}
              <motion.path
                d="M6 42 L22 42 L26 42 L30 24 L34 58 L38 34 L42 42 L52 42 L56 36 L60 42 L90 42"
                stroke="#10B981"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Sweeping Laser Dot on ECG Line */}
              <motion.circle
                cx="34"
                cy="58"
                r="3"
                fill="#34D399"
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />

              {/* Monitor Top Status LED */}
              <circle cx="84" cy="14" r="2.5" fill="#10B981" />

              {/* Monitor Bottom Stand */}
              <rect x="40" y="78" width="16" height="14" rx="2" fill="#087F68" />
              <rect x="30" y="90" width="36" height="4" rx="2" fill="#055B4B" />
            </g>

            {/* 2. STETHOSCOPE OVERLAY (Left) */}
            <motion.g
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "90px 45px" }}
            >
              <g transform="translate(68, 25)">
                {/* Stethoscope Chestpiece */}
                <circle cx="20" cy="65" r="14" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
                <circle cx="20" cy="65" r="9" fill="#087F68" />
                <circle cx="20" cy="65" r="4" fill="#A7F3D0" />

                {/* Rubber Tube Arch */}
                <path
                  d="M20 51 C20 25, 55 25, 75 42"
                  stroke="#1E293B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Ear Tubes */}
                <path
                  d="M60 14 L48 24 L52 35"
                  stroke="#64748B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </motion.g>

            {/* 3. OPD QUEUE ACTIVE BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(12, 72)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#DFF5EE" />
                <circle cx="13" cy="17" r="2.5" fill="#087F68" />
                <text x="24" y="14.5" textAnchor="start" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  OPD QUEUE: 4 ACTIVE
                </text>
                <text x="24" y="25" textAnchor="start" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Room 402 · 12 Remaining
                </text>
              </g>
            </motion.g>

            {/* 4. VITALS BP / NORMAL SINUS BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 40)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  ECG: NORMAL SINUS
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  76 BPM · 126/82 mmHg
                </text>
              </g>
            </motion.g>

            {/* 5. FLOATING VITALS TELEMETRY SATELLITE (Right Lower) */}
            <motion.g
              animate={{
                y: [4, -4, 4],
                scale: [0.95, 1.05, 0.95]
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <g transform="translate(268, 88)">
                <rect x="0" y="0" width="84" height="22" rx="6" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.2" />
                <circle cx="12" cy="11" r="3" fill="#10B981" />
                <text x="48" y="14.5" textAnchor="middle" fill="#087F68" fontSize="7" fontWeight="900" fontFamily="sans-serif">
                  SpO2: 99% AIR
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
