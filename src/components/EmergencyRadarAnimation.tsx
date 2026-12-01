import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Siren } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type EmergencyRadarAnimationProps = {
  headerSlot?: ReactNode;
  children?: ReactNode;
};

export default function EmergencyRadarAnimation({
  headerSlot,
  children,
}: EmergencyRadarAnimationProps = {}) {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FFF5F6] border border-[#FCD4D9] rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#E11D48 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-2.5">
        {/* Left Information Badge */}
        <div className="space-y-0.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
            <Siren size={11} className="text-rose-600 animate-pulse" aria-hidden="true" />
            <span>{t("24/7 Immediate Emergency Dispatch")}</span>
          </div>
          {headerSlot ? (
            headerSlot
          ) : (
            <h3 className="text-base sm:text-lg font-black text-[#172D2A]">
              {t("National Emergency Radar & Fast Trauma Triage")}
            </h3>
          )}
        </div>

        {/* Center / Right Animated Ambulance & Radar Wave SVG */}
        <div className="w-full md:w-auto flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[230px] h-[70px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="188" cy="126" rx="135" ry="7" fill="#FCE4E8" />

            {/* 1. RADAR SONAR PULSE WAVES EMANATING FROM SIREN */}
            <motion.circle
              cx="180"
              cy="60"
              r="18"
              stroke="#E11D48"
              strokeWidth="2"
              fill="none"
              animate={{ r: [18, 62], opacity: [0.8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.circle
              cx="180"
              cy="60"
              r="18"
              stroke="#2563EB"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [18, 76], opacity: [0.6, 0] }}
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
              {/* Seamless Unified Van Silhouette */}
              <path
                d="M18 30 H110 C114 30 117 32 119 36 L133 50 C136 53 137 56 137 60 V71 C137 73.2 135.2 75 133 75 H18 C14.7 75 12 72.3 12 69 V36 C12 32.7 14.7 30 18 30 Z"
                fill="#FFFFFF"
                stroke="#E11D48"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Red Paramedic Stripe (Cleanly Below Cross & Windows) */}
              <rect x="13" y="55" width="123" height="6" fill="#E11D48" />

              {/* Subtle Cabin Door Seam */}
              <line x1="103" y1="31" x2="103" y2="74" stroke="#F8B4C0" strokeWidth="1.5" />

              {/* Front Windshield */}
              <path
                d="M111 36 H117 L130 50 H111 C109.9 50 109 49.1 109 48 V38 C109 36.9 109.9 36 111 36 Z"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Rear Side Window */}
              <rect x="70" y="36" width="26" height="14" rx="3.5" fill="#DFF5EE" stroke="#087F68" strokeWidth="1.3" />

              {/* Medical Red Cross */}
              <rect x="42" y="34" width="6" height="16" rx="1.5" fill="#E11D48" />
              <rect x="37" y="39" width="16" height="6" rx="1.5" fill="#E11D48" />

              {/* Headlight Lamp & Beam */}
              <rect x="133" y="62" width="4" height="6" rx="1.5" fill="#FBBF24" />
              <motion.polygon
                points="138,65 170,56 170,74"
                fill="url(#headlight-gradient)"
                opacity="0.3"
                animate={{ opacity: [0.15, 0.45, 0.15] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />

              {/* WHEELS with Recessed Well Contrast */}
              <circle cx="40" cy="75" r="14" fill="#FFF5F6" />
              <circle cx="40" cy="75" r="11.5" fill="#1E293B" />
              <circle cx="40" cy="75" r="5" fill="#94A3B8" />

              <circle cx="114" cy="75" r="14" fill="#FFF5F6" />
              <circle cx="114" cy="75" r="11.5" fill="#1E293B" />
              <circle cx="114" cy="75" r="5" fill="#94A3B8" />

              {/* 4. ROOFTOP EMERGENCY LIGHTBAR (Flashing Alternating Red & Blue) */}
              <g transform="translate(59, 22)">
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

      {children}
    </div>
  );
}
