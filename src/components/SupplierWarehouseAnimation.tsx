import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function SupplierWarehouseAnimation() {
  const { t } = useLanguage();
  return (
    <div
      className="relative w-full h-20 sm:h-24 rounded-2xl overflow-hidden border border-[#dff5ee] bg-white shadow-xs select-none flex items-center"
      style={{ backgroundColor: "#ffffff", borderColor: "#dff5ee" }}
      aria-label="Wholesale medicine depot forklift loading animation"
    >
      {/* Background Logistics Depot Rack Rhythm */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-8 opacity-30">
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
      </div>

      {/* Depot Wall Watermark & Status Pill */}
      <div className="absolute top-2.5 inset-x-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#087f68] animate-ping shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#087f68] uppercase font-mono truncate">
            {t("Shusrusha Central Logistics Depot · Wholesale Fulfillment")}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dff5ee] border border-[#087f68]/20 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#087f68]" />
          <span className="text-[9px] font-bold text-[#087f68] tracking-wide uppercase">
            {t("Loading Dock 04 · Active")}
          </span>
        </div>
      </div>

      {/* Bottom Industrial Dock Floor Line */}
      <div className="absolute bottom-3 left-0 right-0 h-[2px] bg-[#b1b7c2]/40" />

      {/* Ambient Supply Chain Pulse Rhythm */}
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

      {/* Animated Moving Forklift & Logistics Crew (Gliding Left to Right) */}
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
          {/* 1. WAREHOUSE SUPERVISOR / ESCORT (LEFTMOST)              */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
          >
            {/* Legs & Safety Boots */}
            <line x1="28" y1="52" x2="22" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="36" y1="52" x2="42" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="20" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="44" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* High-Vis Vest (#dff5ee) over #087f68 Work Uniform */}
            <path
              d="M24 30 L40 30 L43 54 L21 54 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />
            {/* Reflective Safety Stripes */}
            <line x1="26" y1="38" x2="38" y2="38" stroke="#ffffff" strokeWidth="2" />
            <line x1="24" y1="46" x2="40" y2="46" stroke="#ffffff" strokeWidth="2" />

            {/* Holding Inventory Manifest Clipboard / Tablet */}
            <rect x="38" y="36" width="13" height="16" rx="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <rect x="40" y="38" width="9" height="11" rx="1" fill="#087f68" />
            {/* Manifest Barcode lines */}
            <line x1="42" y1="41" x2="47" y2="41" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="42" y1="44" x2="47" y2="44" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="42" y1="47" x2="46" y2="47" stroke="#ffffff" strokeWidth="0.8" />

            {/* Supervisor Head & White Safety Hardhat */}
            <circle cx="32" cy="18" r="7" fill="#087f68" />
            <path d="M24 17 L40 17 L38 10 L26 10 Z" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <rect x="23" y="16.5" width="18" height="2" rx="1" fill="#087f68" />
          </motion.g>

          {/* ======================================================== */}
          {/* 2. MOTORIZED DEPOT FORKLIFT & MEDICINE PALLET (CENTER)    */}
          {/* ======================================================== */}
          <g>
            {/* Forklift Heavy Chassis (#087f68) */}
            <path
              d="M70 65 L70 42 L95 42 L110 52 L145 52 L145 65 Z"
              fill="#087f68"
              stroke="#ffffff"
              strokeWidth="1"
            />

            {/* Counterweight & Warning Stripes on Rear */}
            <rect x="70" y="48" width="12" height="17" rx="2" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />
            <line x1="72" y1="52" x2="80" y2="52" stroke="#087f68" strokeWidth="1.2" />
            <line x1="72" y1="56" x2="80" y2="56" stroke="#087f68" strokeWidth="1.2" />
            <line x1="72" y1="60" x2="80" y2="60" stroke="#087f68" strokeWidth="1.2" />

            {/* Overhead Protective Steel Roll Cage (#b1b7c2) */}
            <line x1="84" y1="42" x2="84" y2="20" stroke="#b1b7c2" strokeWidth="2.5" />
            <line x1="116" y1="52" x2="116" y2="20" stroke="#b1b7c2" strokeWidth="2.5" />
            <line x1="80" y1="20" x2="122" y2="20" stroke="#b1b7c2" strokeWidth="3" strokeLinecap="round" />
            {/* Overhead Cross Bars */}
            <line x1="94" y1="20" x2="94" y2="22" stroke="#ffffff" strokeWidth="2" />
            <line x1="106" y1="20" x2="106" y2="22" stroke="#ffffff" strokeWidth="2" />

            {/* Forklift Operator Inside Cabin */}
            <circle cx="100" cy="30" r="6" fill="#087f68" />
            {/* Operator Safety Hardhat */}
            <path d="M93 29 L107 29 L105 23 L95 23 Z" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.8" />
            {/* Operator High-Vis Vest */}
            <path d="M95 36 L105 36 L106 48 L94 48 Z" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
            {/* Steering Wheel */}
            <line x1="110" y1="42" x2="114" y2="38" stroke="#b1b7c2" strokeWidth="2.5" />
            <ellipse cx="114" cy="38" rx="2" ry="4" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Front Hydraulic Dual Lift Mast Rails (#b1b7c2) */}
            <line x1="144" y1="18" x2="144" y2="68" stroke="#b1b7c2" strokeWidth="3" />
            <line x1="149" y1="18" x2="149" y2="68" stroke="#b1b7c2" strokeWidth="3" />
            <line x1="142" y1="22" x2="151" y2="22" stroke="#087f68" strokeWidth="2" />
            <line x1="142" y1="44" x2="151" y2="44" stroke="#087f68" strokeWidth="2" />

            {/* Lift Carriage Plate & Horizontal Forks extending forward */}
            <rect x="145" y="56" width="6" height="12" rx="1" fill="#087f68" />
            <line x1="148" y1="66" x2="216" y2="66" stroke="#b1b7c2" strokeWidth="3" strokeLinecap="round" />

            {/* Spinning Rear Wheel (Local center at 88, 72) */}
            <g transform="translate(88, 72)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.65, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="5.5" fill="#ffffff" stroke="#087f68" strokeWidth="2.5" />
                <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#b1b7c2" strokeWidth="1" />
                <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#b1b7c2" strokeWidth="1" />
                <circle cx="0" cy="0" r="2" fill="#087f68" />
              </motion.g>
            </g>

            {/* Spinning Front Drive Wheel (Local center at 138, 72) */}
            <g transform="translate(138, 72)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.65, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="6" fill="#ffffff" stroke="#087f68" strokeWidth="2.8" />
                <line x1="0" y1="-6" x2="0" y2="6" stroke="#b1b7c2" strokeWidth="1.2" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#b1b7c2" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.2" fill="#087f68" />
              </motion.g>
            </g>

            {/* ================= WHOLESALE CARGO PALLET & CARTONS ================= */}
            <motion.g
              animate={{ y: [0, -1.8, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
            >
              {/* Wooden / Metallic Pallet Slats (#b1b7c2) */}
              <rect x="156" y="60" width="56" height="4" rx="1" fill="#b1b7c2" stroke="#087f68" strokeWidth="0.8" />
              <rect x="160" y="64" width="8" height="2" fill="#087f68" />
              <rect x="180" y="64" width="8" height="2" fill="#087f68" />
              <rect x="200" y="64" width="8" height="2" fill="#087f68" />

              {/* Lower Tier Cartons: 2 Large Wholesale Medicine Boxes */}
              {/* Carton 1 (Napa 500mg Batch #WH-2026) */}
              <g transform="translate(158, 41)">
                <rect x="0" y="0" width="24" height="19" rx="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
                <rect x="2" y="2" width="20" height="4" rx="1" fill="#dff5ee" />
                {/* Strapping band */}
                <line x1="12" y1="0" x2="12" y2="19" stroke="#087f68" strokeWidth="1.2" />
                {/* DGDA Medical Cross */}
                <path d="M6 11 L6 15 M4 13 L8 13" stroke="#087f68" strokeWidth="1.2" strokeLinecap="round" />
              </g>

              {/* Carton 2 (Seclo 20mg / Antibiotics) */}
              <g transform="translate(184, 41)">
                <rect x="0" y="0" width="26" height="19" rx="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
                <rect x="2" y="2" width="22" height="4" rx="1" fill="#dff5ee" />
                {/* Strapping band */}
                <line x1="13" y1="0" x2="13" y2="19" stroke="#087f68" strokeWidth="1.2" />
                {/* Barcode */}
                <line x1="6" y1="10" x2="6" y2="15" stroke="#087f68" strokeWidth="0.8" />
                <line x1="8" y1="10" x2="8" y2="15" stroke="#087f68" strokeWidth="0.6" />
                <line x1="18" y1="10" x2="18" y2="15" stroke="#087f68" strokeWidth="1" />
                <line x1="20" y1="10" x2="20" y2="15" stroke="#087f68" strokeWidth="0.6" />
              </g>

              {/* Upper Tier Carton (Normal Saline IV 1000ml) */}
              <g transform="translate(166, 23)">
                <rect x="0" y="0" width="34" height="18" rx="2" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />
                <rect x="2" y="2" width="30" height="4" rx="1" fill="#ffffff" />
                {/* Strapping band */}
                <line x1="12" y1="0" x2="12" y2="18" stroke="#087f68" strokeWidth="1.2" />
                {/* Saline IV Drop Icon */}
                <path d="M5 10 C5 8, 8 8, 8 10 C8 13, 5 15, 5 10" fill="#087f68" />
                {/* Label text */}
                <text x="23" y="12.5" textAnchor="middle" fontSize="3.8" fontWeight="bold" fill="#087f68" fontFamily="monospace">
                  IV-1000
                </text>
              </g>

              {/* Floating RFID Dispatch Pulse Badge */}
              <motion.g
                animate={{ y: [0, -3, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
              >
                <rect x="170" y="11" width="26" height="8" rx="4" fill="#ffffff" stroke="#087f68" strokeWidth="0.8" />
                <text x="183" y="16.5" textAnchor="middle" fontSize="4.1" fontWeight="bold" fill="#087f68" fontFamily="monospace">
                  RFID ⚡
                </text>
              </motion.g>
            </motion.g>
          </g>

          {/* ======================================================== */}
          {/* 3. LOADING DOCK MARSHALL / RECEIVER (RIGHTMOST)          */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut", delay: 0.2 }}
          >
            {/* Legs & Safety Boots */}
            <line x1="298" y1="52" x2="292" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="306" y1="52" x2="312" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="290" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="314" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* High-Vis Safety Vest (#dff5ee) over #087f68 Uniform */}
            <path
              d="M294 31 L310 31 L313 53 L291 53 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />
            {/* Reflective Stripes */}
            <line x1="296" y1="39" x2="308" y2="39" stroke="#ffffff" strokeWidth="2" />
            <line x1="294" y1="47" x2="310" y2="47" stroke="#ffffff" strokeWidth="2" />

            {/* Raised Guiding Signal Baton / Flashlight (#087f68 + #dff5ee beam) */}
            <path
              d="M305 38 L320 28"
              stroke="#dff5ee"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line x1="320" y1="28" x2="328" y2="20" stroke="#087f68" strokeWidth="2.5" strokeLinecap="round" />
            {/* Baton Light Glow */}
            <circle cx="328" cy="20" r="3.5" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />

            {/* Left Arm signaling forklift forward */}
            <path
              d="M296 38 L284 45"
              stroke="#dff5ee"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="284" cy="45" r="2.5" fill="#087f68" />

            {/* Marshall Head & Safety Hardhat */}
            <circle cx="302" cy="18" r="7" fill="#087f68" />
            <path d="M294 17 L310 17 L308 10 L296 10 Z" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <rect x="293" y="16.5" width="18" height="2" rx="1" fill="#087f68" />

            {/* Truck Cargo Bay Outline Silhouette on Far Right */}
            <g transform="translate(332, 22)">
              <rect x="0" y="0" width="38" height="46" rx="3" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.5" />
              <rect x="3" y="3" width="32" height="40" rx="1" fill="#dff5ee" opacity="0.6" />
              {/* Cold-Chain Van Door Bar */}
              <line x1="0" y1="23" x2="38" y2="23" stroke="#087f68" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="8" cy="23" r="2" fill="#087f68" />
            </g>
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
