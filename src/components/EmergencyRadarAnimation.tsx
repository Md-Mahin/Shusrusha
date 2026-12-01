import { motion } from "motion/react";
import { Siren } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function EmergencyRadarAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FFF5F6] border border-[#FCD4D9] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
            <Siren size={14} className="text-rose-600 animate-pulse" />
            <span>{t("24/7 Immediate Emergency Dispatch")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("National Emergency Radar & Fast Trauma Triage")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Direct telemetry connection to 999 dispatch, nearest ICU/Cardiac ambulances, and active emergency hospital trauma beds in Dhaka.")}
          </p>
        </div>

        {/* Center / Right Animated Ambulance & Radar Wave SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="140" ry="8" fill="#FCE4E8" />

            {/* 1. RADAR SONAR PULSE WAVES EMANATING FROM SIREN */}
            <motion.circle
              cx="170"
              cy="48"
              r="20"
              stroke="#E11D48"
              strokeWidth="2"
              fill="none"
              animate={{ r: [20, 65], opacity: [0.8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.circle
              cx="170"
              cy="48"
              r="20"
              stroke="#2563EB"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [20, 80], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />

            {/* 2. EMERGENCY ECG MONITOR LINE (Background) */}
            <g opacity="0.4">
              <path
                d="M10 70 L50 70 L60 55 L70 85 L80 65 L90 70 L120 70"
                stroke="#E11D48"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M260 70 L290 70 L300 50 L310 90 L320 62 L330 70 L370 70"
                stroke="#E11D48"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* 3. AMBULANCE CHASSIS & DETAILS */}
            <g transform="translate(110, 36)">
              {/* Ambulance Main Body */}
              <rect x="15" y="32" width="105" height="42" rx="6" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />
              {/* Cabin Slope */}
              <path d="M120 45 L135 55 L135 74 L120 74 Z" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />
              {/* Windshield */}
              <path d="M118 48 L130 57 L118 57 Z" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.5" />

              {/* Red Paramedic Stripe */}
              <rect x="15" y="52" width="120" height="7" fill="#E11D48" />

              {/* Medical Red Cross */}
              <rect x="52" y="36" width="6" height="18" rx="1.5" fill="#E11D48" />
              <rect x="46" y="42" width="18" height="6" rx="1.5" fill="#E11D48" />

              {/* Ambulance Windows */}
              <rect x="75" y="36" width="22" height="12" rx="3" fill="#DFF5EE" stroke="#087F68" strokeWidth="1" />

              {/* Front Headlight */}
              <motion.polygon
                points="136,65 170,55 170,75"
                fill="url(#headlight-gradient)"
                opacity="0.3"
                animate={{ opacity: [0.15, 0.45, 0.15] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />

              {/* WHEELS */}
              {/* Back Wheel */}
              <circle cx="38" cy="74" r="13" fill="#1E293B" />
              <circle cx="38" cy="74" r="6" fill="#94A3B8" />
              {/* Front Wheel */}
              <circle cx="112" cy="74" r="13" fill="#1E293B" />
              <circle cx="112" cy="74" r="6" fill="#94A3B8" />

              {/* 4. ROOFTOP EMERGENCY LIGHTBAR (Flashing Alternating Red & Blue) */}
              <g transform="translate(68, 24)">
                {/* Siren Base Plinth */}
                <rect x="0" y="5" width="22" height="3" rx="1" fill="#475569" />

                {/* Red Strobe Beacon */}
                <motion.rect
                  x="1"
                  y="1"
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
                {/* Blue Strobe Beacon */}
                <motion.rect
                  x="12"
                  y="1"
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
            </g>

            {/* 5. 999 SOS BADGE (Left Floating Indicator) */}
            <g transform="translate(22, 45)">
              <rect x="0" y="0" width="64" height="28" rx="8" fill="#FFF" stroke="#E11D48" strokeWidth="2" />
              <text x="24" y="19" textAnchor="middle" fill="#E11D48" fontSize="12" fontWeight="900" fontFamily="sans-serif">
                999
              </text>
              <motion.circle
                cx="50"
                cy="14"
                r="4"
                fill="#E11D48"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </g>

            {/* 6. TRAUMA ICU READY BADGE (Right Floating Indicator) */}
            <g transform="translate(290, 45)">
              <rect x="0" y="0" width="76" height="28" rx="8" fill="#FFF" stroke="#087F68" strokeWidth="2" />
              <text x="30" y="18" textAnchor="middle" fill="#087F68" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
                ICU OK
              </text>
              <circle cx="60" cy="14" r="3.5" fill="#10B981" />
            </g>

            <defs>
              <linearGradient id="headlight-gradient" x1="136" y1="65" x2="170" y2="65" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24" stopOpacity="0.8" />
                <stop offset="1" stopColor="#FBBF24" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
