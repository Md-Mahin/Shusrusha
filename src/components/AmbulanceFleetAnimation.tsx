import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function AmbulanceFleetAnimation() {
  const { t } = useLanguage();
  return (
    <div
      className="relative w-full h-20 sm:h-24 rounded-2xl overflow-hidden border border-[#dff5ee] bg-white shadow-xs select-none flex items-center"
      style={{ backgroundColor: "#ffffff", borderColor: "#dff5ee" }}
      aria-label="ICU ambulance rapid response corridor animation"
    >
      {/* Background Emergency Corridor Bay Rhythm */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-8 opacity-30">
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
      </div>

      {/* Corridor Wall Watermark & Status Pill */}
      <div className="absolute top-2.5 inset-x-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#087f68] animate-ping shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#087f68] uppercase font-mono truncate">
            {t("Shusrusha Rapid Response · ICU Ambulance Dispatch Corridor")}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dff5ee] border border-[#087f68]/20 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#087f68]" />
          <span className="text-[9px] font-bold text-[#087f68] tracking-wide uppercase">
            {t("Unit 04 · Radar Active")}
          </span>
        </div>
      </div>

      {/* Bottom Roadway Track Line */}
      <div className="absolute bottom-3 left-0 right-0 h-[2px] bg-[#b1b7c2]/40" />

      {/* Ambient Telemetry Pulse Rhythm */}
      <svg
        className="absolute bottom-1 left-0 w-full h-6 pointer-events-none opacity-20"
        preserveAspectRatio="none"
        viewBox="0 0 1000 24"
      >
        <path
          d="M0,12 L180,12 L190,6 L195,18 L200,4 L205,20 L210,12 L430,12 L440,6 L445,18 L450,4 L455,20 L460,12 L680,12 L690,6 L695,18 L700,4 L705,20 L710,12 L1000,12"
          fill="none"
          stroke="#087f68"
          strokeWidth="1.5"
        />
      </svg>

      {/* Animated Moving ICU Ambulance & Paramedic Escort (Gliding Left to Right) */}
      <motion.div
        className="absolute bottom-1 flex items-end will-change-transform"
        initial={{ x: "-390px" }}
        animate={{ x: "calc(100vw + 60px)" }}
        transition={{
          repeat: Infinity,
          duration: 10.5,
          ease: "linear",
        }}
      >
        <svg
          viewBox="0 0 380 82"
          className="w-[380px] h-[82px] overflow-visible"
          fill="none"
        >
          {/* ======================================================== */}
          {/* 1. TRAILING GPS RADAR SIGNAL & SPEED LINES (LEFTMOST)    */}
          {/* ======================================================== */}
          <g>
            {/* Expanding GPS Telemetry Beacon Waves */}
            <motion.path
              d="M72 34 C64 40, 64 52, 72 58"
              stroke="#087f68"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              animate={{ opacity: [0.2, 0.9, 0.2], x: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
            />
            <motion.path
              d="M64 29 C53 38, 53 54, 64 63"
              stroke="#b1b7c2"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
              animate={{ opacity: [0.15, 0.7, 0.15], x: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.25 }}
            />

            {/* Speed Motion Streaks */}
            <line x1="22" y1="42" x2="54" y2="42" stroke="#dff5ee" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="12" y1="50" x2="48" y2="50" stroke="#b1b7c2" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="6 4" />
            <line x1="30" y1="58" x2="58" y2="58" stroke="#dff5ee" strokeWidth="2" strokeLinecap="round" />

            {/* Floating GPS Ping Pill */}
            <motion.g
              animate={{ y: [0, -2.5, 0], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            >
              <rect x="24" y="23" width="38" height="9" rx="4.5" fill="#ffffff" stroke="#087f68" strokeWidth="0.9" />
              <text x="43" y="29.5" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#087f68" fontFamily="monospace">
                GPS · 999
              </text>
            </motion.g>
          </g>

          {/* ======================================================== */}
          {/* 2. HIGH-ROOF ICU CRITICAL CARE AMBULANCE (CENTER)        */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -1, 0] }}
            transition={{ repeat: Infinity, duration: 0.35, ease: "easeInOut" }}
          >
            {/* Ambulance Main Boxy Body (#ffffff + #087f68 border) */}
            <rect
              x="82"
              y="22"
              width="98"
              height="45"
              rx="4"
              fill="#ffffff"
              stroke="#087f68"
              strokeWidth="2"
            />
            {/* Rear Door Seam & Latch */}
            <line x1="104" y1="22" x2="104" y2="67" stroke="#b1b7c2" strokeWidth="1.2" />
            <rect x="98" y="42" width="3" height="6" rx="1" fill="#b1b7c2" />

            {/* Mint Green Emergency Paramedic Stripe */}
            <rect x="82" y="51" width="98" height="6" fill="#dff5ee" />
            <line x1="82" y1="54" x2="180" y2="54" stroke="#087f68" strokeWidth="1.2" />

            {/* Ambulance Windows & Onboard ICU Monitor Silhouette */}
            <rect x="144" y="28" width="28" height="14" rx="2" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />
            <path
              d="M147 35 L152 35 L155 31 L158 39 L161 33 L164 35 L169 35"
              stroke="#087f68"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Medical Cross Emblem on Ambulance Body */}
            <rect x="122" y="29" width="6" height="18" rx="1.5" fill="#087f68" />
            <rect x="116" y="35" width="18" height="6" rx="1.5" fill="#087f68" />

            {/* Forward High-Roof Cab */}
            <path
              d="M180 28 L204 28 L222 46 L222 67 L180 67 Z"
              fill="#ffffff"
              stroke="#087f68"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Cab Windshield (#dff5ee) */}
            <path
              d="M185 32 L201 32 L214 46 L185 46 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />
            {/* Driver Silhouette Inside Cab */}
            <circle cx="194" cy="40" r="3.5" fill="#087f68" />
            <path d="M189 46 C189 43, 199 43, 199 46" fill="#087f68" />

            {/* Front Cab Stripe & Grille */}
            <rect x="180" y="51" width="42" height="6" fill="#087f68" />
            <line x1="217" y1="59" x2="222" y2="59" stroke="#b1b7c2" strokeWidth="2" strokeLinecap="round" />

            {/* Front Headlight & Mint Light Beam Cone */}
            <rect x="220" y="55" width="4" height="6" rx="1.5" fill="#087f68" />
            <motion.polygon
              points="224,58 258,47 258,69"
              fill="#dff5ee"
              animate={{ opacity: [0.35, 0.75, 0.35] }}
              transition={{ repeat: Infinity, duration: 1.0, ease: "easeInOut" }}
            />

            {/* Flashing Roof Emergency Lightbar (#087f68 + #dff5ee within color code) */}
            <g transform="translate(160, 14)">
              <rect x="0" y="4" width="26" height="4" rx="1.5" fill="#b1b7c2" />
              <motion.rect
                x="2"
                y="0"
                width="10"
                height="5"
                rx="2"
                fill="#087f68"
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
              />
              <motion.rect
                x="14"
                y="0"
                width="10"
                height="5"
                rx="2"
                fill="#dff5ee"
                stroke="#087f68"
                strokeWidth="0.9"
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
              />
              {/* Pulsing Siren Radar Arc Above Lightbar */}
              <motion.path
                d="M6 -3 C10 -7, 16 -7, 20 -3"
                stroke="#087f68"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                animate={{ opacity: [0, 0.9, 0], y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 0.9, ease: "easeOut" }}
              />
            </g>

            {/* Wheel Wells & Spinning Rear Wheel (Floor contact at y = 72) */}
            <g transform="translate(108, 70)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.55, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="7" fill="#ffffff" stroke="#087f68" strokeWidth="2.8" />
                <line x1="0" y1="-6" x2="0" y2="6" stroke="#b1b7c2" strokeWidth="1.2" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#b1b7c2" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.5" fill="#087f68" />
              </motion.g>
            </g>

            {/* Spinning Front Wheel (Floor contact at y = 70) */}
            <g transform="translate(198, 70)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.55, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="7" fill="#ffffff" stroke="#087f68" strokeWidth="2.8" />
                <line x1="0" y1="-6" x2="0" y2="6" stroke="#b1b7c2" strokeWidth="1.2" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#b1b7c2" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.5" fill="#087f68" />
              </motion.g>
            </g>
          </motion.g>

          {/* ======================================================== */}
          {/* 3. PARAMEDIC RECEIVER & HOSPITAL TRAUMA GATE (RIGHTMOST) */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut", delay: 0.15 }}
          >
            {/* Paramedic Legs & Boots */}
            <line x1="286" y1="52" x2="280" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="294" y1="52" x2="300" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="278" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="302" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Paramedic Reflector Vest (#dff5ee) & Uniform */}
            <path
              d="M282 31 L298 31 L301 53 L279 53 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />
            <line x1="284" y1="39" x2="296" y2="39" stroke="#ffffff" strokeWidth="2" />
            <line x1="282" y1="47" x2="298" y2="47" stroke="#ffffff" strokeWidth="2" />

            {/* Paramedic Holding Wireless Dispatch Radio */}
            <path d="M294 37 L305 31" stroke="#dff5ee" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="304" y="25" width="5" height="9" rx="1" fill="#087f68" />
            <line x1="306.5" y1="20" x2="306.5" y2="25" stroke="#b1b7c2" strokeWidth="1.2" />
            <circle cx="306.5" cy="19" r="2" fill="#dff5ee" stroke="#087f68" strokeWidth="0.9" />

            {/* Paramedic Head & Cap */}
            <circle cx="290" cy="18" r="7" fill="#087f68" />
            <path d="M283 16 L297 16 L295 10 L285 10 Z" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.9" />
            <rect x="289" y="12" width="2" height="2" fill="#087f68" />
          </motion.g>

          {/* Emergency Trauma Bay Gate Beacon */}
          <g transform="translate(324, 22)">
            <rect x="0" y="0" width="38" height="46" rx="4" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.5" />
            <rect x="4" y="4" width="30" height="12" rx="2" fill="#087f68" />
            <text x="19" y="12" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#ffffff" fontFamily="monospace">
              ICU BAY
            </text>
            {/* Cross emblem inside bay */}
            <rect x="17" y="23" width="4" height="14" rx="1" fill="#087f68" />
            <rect x="12" y="28" width="14" height="4" rx="1" fill="#087f68" />
            <circle cx="19" cy="41" r="2" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}