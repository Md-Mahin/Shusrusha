import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function DoctorClinicalAnimation() {
  const { t } = useLanguage();
  return (
    <div
      className="relative w-full h-20 sm:h-24 rounded-2xl overflow-hidden border border-[#dff5ee] bg-white shadow-xs select-none flex items-center"
      style={{ backgroundColor: "#ffffff", borderColor: "#dff5ee" }}
      aria-label="Clinical rounds with attending doctor, mobile ECG telemetry cart, and resident consultant"
    >
      {/* Background Outpatient Clinic Corridor Rhythm */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-8 opacity-30">
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
      </div>

      {/* Clinic Wall Watermark & Status Pill */}
      <div className="absolute top-2.5 inset-x-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#087f68] animate-ping shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#087f68] uppercase font-mono truncate">
            {t("Shusrusha Outpatient Wing · Clinical Rounds & Diagnostics")}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dff5ee] border border-[#087f68]/20 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#087f68]" />
          <span className="text-[9px] font-bold text-[#087f68] tracking-wide uppercase">
            {t("OPD Room 402 · Active")}
          </span>
        </div>
      </div>

      {/* Bottom Clinic Floor Track Line */}
      <div className="absolute bottom-3 left-0 right-0 h-[2px] bg-[#b1b7c2]/40" />

      {/* Ambient Floor ECG Pulse Rhythm */}
      <svg
        className="absolute bottom-1 left-0 w-full h-6 pointer-events-none opacity-20"
        preserveAspectRatio="none"
        viewBox="0 0 1000 24"
      >
        <path
          d="M0,12 L160,12 L170,5 L175,19 L180,3 L185,21 L190,12 L420,12 L430,5 L435,19 L440,3 L445,21 L450,12 L680,12 L690,5 L695,19 L700,3 L705,21 L710,12 L1000,12"
          fill="none"
          stroke="#087f68"
          strokeWidth="1.5"
        />
      </svg>

      {/* Animated Moving Clinical Rounds Team & Telemetry Cart (Gliding Left to Right) */}
      <motion.div
        className="absolute bottom-1 flex items-end will-change-transform"
        initial={{ x: "-390px" }}
        animate={{ x: "calc(100vw + 60px)" }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "linear",
        }}
      >
        <svg
          viewBox="0 0 380 82"
          className="w-[380px] h-[82px] overflow-visible"
          fill="none"
        >
          {/* ======================================================== */}
          {/* 1. ATTENDING CARDIOLOGIST PUSHING ECG CART (LEFTMOST)    */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
          >
            {/* Legs & Clinical Shoes */}
            <line x1="36" y1="52" x2="30" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="44" y1="52" x2="50" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="28" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="52" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* White Doctor Lab Coat & #087f68 Scrubs */}
            <path
              d="M32 30 L48 30 L51 54 L29 54 Z"
              fill="#ffffff"
              stroke="#b1b7c2"
              strokeWidth="1.2"
            />
            <path d="M37 30 L43 30 L42 40 L38 40 Z" fill="#087f68" />

            {/* Stethoscope Draped on Shoulders */}
            <path
              d="M36 26 C36 35, 44 35, 44 26"
              stroke="#087f68"
              strokeWidth="1.4"
              fill="none"
            />
            <circle cx="40" cy="36" r="1.8" fill="#087f68" />

            {/* Forward Arm Holding ECG Telemetry Cart Handle */}
            <path
              d="M42 35 L62 40 L76 41"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M42 35 L62 40 L76 41"
              stroke="#b1b7c2"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="76" cy="41" r="2.8" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />

            {/* Doctor Head & Cap */}
            <circle cx="40" cy="18" r="7" fill="#087f68" />
            <rect x="38" y="19" width="7" height="4" rx="1.5" fill="#dff5ee" />
            <path d="M33 17 C33 10, 47 10, 47 17 Z" fill="#dff5ee" />
          </motion.g>

          {/* ======================================================== */}
          {/* 2. MOBILE CARDIOLOGY ECG & DIAGNOSTIC TELEMETRY CART     */}
          {/* ======================================================== */}
          <g>
            {/* Push Handle Bar */}
            <path
              d="M72 41 L82 41 L82 50"
              stroke="#b1b7c2"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Cart Structural Frame & Dual Shelves */}
            <rect x="82" y="38" width="96" height="29" rx="3" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.5" />
            {/* Upper Tray Divider */}
            <rect x="82" y="38" width="96" height="5" rx="2" fill="#087f68" />
            {/* Mid Tray Divider */}
            <line x1="82" y1="54" x2="178" y2="54" stroke="#b1b7c2" strokeWidth="1.5" />

            {/* Diagnostic Drawer & Lab Reagent Racks inside Cart */}
            <rect x="88" y="45" width="38" height="7" rx="1.5" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
            <circle cx="107" cy="48.5" r="1.2" fill="#087f68" />
            {/* Blood / Pathology Sample Vials */}
            <rect x="134" y="45" width="4" height="8" rx="1.5" fill="#087f68" />
            <rect x="141" y="45" width="4" height="8" rx="1.5" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
            <rect x="148" y="45" width="4" height="8" rx="1.5" fill="#087f68" />
            <rect x="155" y="45" width="4" height="8" rx="1.5" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />

            {/* Lower Oxygen Support Tank / Defibrillator Unit */}
            <rect x="88" y="57" width="44" height="8" rx="2" fill="#dff5ee" stroke="#087f68" strokeWidth="0.9" />
            <rect x="138" y="57" width="32" height="8" rx="2" fill="#087f68" />
            <line x1="142" y1="61" x2="164" y2="61" stroke="#dff5ee" strokeWidth="1.2" strokeDasharray="3 2" />

            {/* Top Live Cardiology ECG Waveform Monitor */}
            <rect x="92" y="13" width="52" height="25" rx="3" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.5" />
            <rect x="95" y="16" width="36" height="19" rx="1.5" fill="#087f68" />
            {/* Animated ECG Heartbeat Trace on Monitor Screen */}
            <motion.path
              d="M97 26 L103 26 L106 21 L109 31 L112 19 L115 29 L118 26 L129 26"
              stroke="#dff5ee"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}
            />
            {/* Monitor Side Control Dials & BPM */}
            <circle cx="137" cy="20" r="2" fill="#087f68" />
            <circle cx="137" cy="26" r="2" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
            <rect x="134" y="30" width="6" height="3" rx="1" fill="#087f68" />

            {/* Stethoscope Kit Box on Top Right of Cart */}
            <rect x="150" y="24" width="22" height="14" rx="2" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />
            <path d="M161 28 L161 34 M158 31 L164 31" stroke="#087f68" strokeWidth="1.5" strokeLinecap="round" />

            {/* Floating Live Telemetry Pill above Monitor */}
            <motion.g
              animate={{ y: [0, -2.5, 0], opacity: [0.85, 1, 0.85] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            >
              <rect x="100" y="2" width="36" height="8" rx="4" fill="#ffffff" stroke="#087f68" strokeWidth="0.9" />
              <text x="118" y="8" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#087f68" fontFamily="monospace">
                76 BPM · OK
              </text>
            </motion.g>

            {/* Spinning Rear Caster Wheel (Floor mount at 94, 72) */}
            <g transform="translate(94, 72)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="5.5" fill="#ffffff" stroke="#087f68" strokeWidth="2.2" />
                <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#b1b7c2" strokeWidth="1" />
                <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#b1b7c2" strokeWidth="1" />
                <circle cx="0" cy="0" r="2" fill="#087f68" />
              </motion.g>
            </g>

            {/* Spinning Front Caster Wheel (Floor mount at 166, 72) */}
            <g transform="translate(166, 72)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="5.5" fill="#ffffff" stroke="#087f68" strokeWidth="2.2" />
                <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#b1b7c2" strokeWidth="1" />
                <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#b1b7c2" strokeWidth="1" />
                <circle cx="0" cy="0" r="2" fill="#087f68" />
              </motion.g>
            </g>
          </g>

          {/* ======================================================== */}
          {/* 3. CLINICAL RESIDENT WITH E-PRESCRIPTION TABLET (RIGHT)  */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut", delay: 0.2 }}
          >
            {/* Legs & Shoes */}
            <line x1="214" y1="52" x2="208" y2="70" stroke="#087f68" strokeWidth="3.8" strokeLinecap="round" />
            <line x1="222" y1="52" x2="228" y2="70" stroke="#087f68" strokeWidth="3.8" strokeLinecap="round" />
            <ellipse cx="206" cy="72" rx="3.8" ry="1.8" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="230" cy="72" rx="3.8" ry="1.8" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Scrubs & Coat */}
            <path
              d="M210 31 L226 31 L229 53 L207 53 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />
            <line x1="218" y1="31" x2="218" y2="53" stroke="#ffffff" strokeWidth="1.5" />

            {/* Holding Digital E-Prescription Tablet */}
            <rect x="226" y="33" width="14" height="17" rx="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.2" />
            <rect x="228" y="35" width="10" height="12" rx="1" fill="#087f68" />
            <text x="233" y="42" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#dff5ee" fontFamily="sans-serif">
              Rx
            </text>
            <line x1="230" y1="45" x2="236" y2="45" stroke="#ffffff" strokeWidth="0.9" />

            {/* Arm holding Tablet */}
            <path
              d="M222 36 L228 42"
              stroke="#dff5ee"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="228" cy="42" r="2.2" fill="#087f68" />

            {/* Resident Head & Clinical Cap */}
            <circle cx="218" cy="18" r="6.8" fill="#087f68" />
            <path d="M211 16 L225 16 L223 11 L213 11 Z" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.9" />
            <rect x="217" y="12.5" width="2" height="2" fill="#087f68" />
          </motion.g>

          {/* ======================================================== */}
          {/* 4. CONSULTATION ROOM 402 TELEMETRY STATION (FAR RIGHT)   */}
          {/* ======================================================== */}
          <g transform="translate(274, 22)">
            {/* Consultation Wing Frame */}
            <rect x="0" y="0" width="44" height="46" rx="4" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.5" />
            <rect x="4" y="4" width="36" height="12" rx="2" fill="#dff5ee" />
            <text x="22" y="12" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#087f68" fontFamily="monospace">
              OPD 402
            </text>
            {/* Door Medical Cross */}
            <rect x="20" y="22" width="4" height="14" rx="1" fill="#087f68" />
            <rect x="15" y="27" width="14" height="4" rx="1" fill="#087f68" />
            {/* Active Occupancy Dot */}
            <motion.circle
              cx="36"
              cy="40"
              r="2.5"
              fill="#087f68"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}