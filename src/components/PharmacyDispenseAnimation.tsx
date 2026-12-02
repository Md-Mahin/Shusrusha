import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function PharmacyDispenseAnimation() {
  const { t } = useLanguage();
  return (
    <div
      className="relative w-full h-20 sm:h-24 rounded-2xl overflow-hidden border border-[#dff5ee] bg-white shadow-xs select-none flex items-center"
      style={{ backgroundColor: "#ffffff", borderColor: "#dff5ee" }}
      aria-label="Pharmacy automated medicine dispensing and packaging animation"
    >
      {/* Background Pharmacy Dispensary Shelf Rhythm */}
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
            {t("Shusrusha Dispensary · Automated Prescription Line")}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dff5ee] border border-[#087f68]/20 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#087f68]" />
          <span className="text-[9px] font-bold text-[#087f68] tracking-wide uppercase">
            {t("Dispensing & QC Active")}
          </span>
        </div>
      </div>

      {/* Bottom Conveyor Bed Track Line */}
      <div className="absolute bottom-3 left-0 right-0 h-[2px] bg-[#b1b7c2]/40" />

      {/* Ambient Floor Pulse Rhythm */}
      <svg
        className="absolute bottom-1 left-0 w-full h-6 pointer-events-none opacity-20"
        preserveAspectRatio="none"
        viewBox="0 0 1000 24"
      >
        <path
          d="M0,12 L150,12 L160,6 L165,18 L170,4 L175,20 L180,12 L400,12 L410,6 L415,18 L420,4 L425,20 L430,12 L650,12 L660,6 L665,18 L670,4 L675,20 L680,12 L1000,12"
          fill="none"
          stroke="#087f68"
          strokeWidth="1.5"
        />
      </svg>

      {/* Animated Moving Dispensary Team & Conveyor (Gliding Left to Right) */}
      <motion.div
        className="absolute bottom-1 flex items-end will-change-transform"
        initial={{ x: "-370px" }}
        animate={{ x: "calc(100vw + 60px)" }}
        transition={{
          repeat: Infinity,
          duration: 11.5,
          ease: "linear",
        }}
      >
        <svg
          viewBox="0 0 360 82"
          className="w-[360px] h-[82px] overflow-visible"
          fill="none"
        >
          {/* ======================================================== */}
          {/* 1. PHARMACIST (SCANNING & VERIFICATION - LEFTMOST)       */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
          >
            {/* Legs & Shoes */}
            <line x1="28" y1="52" x2="22" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="36" y1="52" x2="42" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="20" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="44" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* White Pharmacist Lab Coat with Emerald Scrubs */}
            <path
              d="M24 30 L40 30 L43 54 L21 54 Z"
              fill="#ffffff"
              stroke="#b1b7c2"
              strokeWidth="1.2"
            />
            <path d="M29 30 L35 30 L34 40 L30 40 Z" fill="#087f68" />

            {/* Right Arm Holding Barcode Scanner */}
            <path
              d="M32 35 L52 41 L58 43"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Handheld Scanner Body (#ffffff + #087f68 handle) */}
            <rect x="56" y="39" width="10" height="6" rx="1.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <rect x="57" y="44" width="4" height="6" rx="1" fill="#087f68" />
            {/* Scanning Laser Beam Angled at Medicine Pack */}
            <motion.path
              d="M66 42 L88 47"
              stroke="#087f68"
              strokeWidth="1.5"
              strokeDasharray="2 2"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
            />

            {/* Pharmacist Head, Mask & Cap */}
            <circle cx="32" cy="18" r="7" fill="#087f68" />
            <rect x="29" y="19" width="7" height="4" rx="1.5" fill="#dff5ee" />
            <path d="M25 18 C25 11, 39 11, 39 18 Z" fill="#dff5ee" />
          </motion.g>

          {/* ======================================================== */}
          {/* 2. AUTOMATED ROLLER CONVEYOR & MEDICINE PACKS (CENTER)    */}
          {/* ======================================================== */}
          <g>
            {/* Conveyor Bed Surface */}
            <rect
              x="68"
              y="50"
              width="180"
              height="5"
              rx="2.5"
              fill="#087f68"
              stroke="#ffffff"
              strokeWidth="0.8"
            />
            {/* Conveyor Side Rail Legs */}
            <line x1="80" y1="55" x2="80" y2="70" stroke="#b1b7c2" strokeWidth="2.5" />
            <line x1="140" y1="55" x2="140" y2="70" stroke="#b1b7c2" strokeWidth="2.5" />
            <line x1="200" y1="55" x2="200" y2="70" stroke="#b1b7c2" strokeWidth="2.5" />
            <line x1="75" y1="70" x2="205" y2="70" stroke="#b1b7c2" strokeWidth="2" strokeLinecap="round" />

            {/* Rotating Conveyor Roller Gears (Localized in-place rotation) */}
            {[80, 110, 140, 170, 200].map((rx) => (
              <g key={rx} transform={`translate(${rx}, 72)`}>
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
                >
                  <circle cx="0" cy="0" r="5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1.8" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="#b1b7c2" strokeWidth="1" />
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="#b1b7c2" strokeWidth="1" />
                  <circle cx="0" cy="0" r="1.8" fill="#087f68" />
                </motion.g>
              </g>
            ))}

            {/* Medicine 1: Box (Napa 500mg) - #ffffff with #087f68 cross */}
            <g transform="translate(80, 36)">
              <rect x="0" y="0" width="22" height="13" rx="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
              <rect x="2" y="2" width="18" height="3" rx="1" fill="#dff5ee" />
              {/* Medical Cross */}
              <path d="M11 7 L11 11 M9 9 L13 9" stroke="#087f68" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Floating QC Badge above Box 1 */}
            <motion.g
              animate={{ y: [0, -3, 0], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <rect x="83" y="24" width="16" height="7" rx="3.5" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
              <text x="91" y="29.5" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#087f68" fontFamily="monospace">
                QC ✓
              </text>
            </motion.g>

            {/* Medicine 2: Blister Strip (Seclo 20mg Capsules) - #dff5ee foil */}
            <g transform="translate(112, 38)">
              <rect x="0" y="0" width="28" height="11" rx="2" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />
              {/* 4 Silver Pills */}
              <circle cx="5" cy="5.5" r="2.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.8" />
              <circle cx="11" cy="5.5" r="2.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.8" />
              <circle cx="17" cy="5.5" r="2.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.8" />
              <circle cx="23" cy="5.5" r="2.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.8" />
            </g>

            {/* Medicine 3: Syrup Bottle with Measurement Gauge */}
            <g transform="translate(150, 31)">
              {/* Emerald Cap */}
              <rect x="5" y="0" width="6" height="3" rx="1" fill="#087f68" />
              {/* Bottle Neck & Body */}
              <path
                d="M6 3 L10 3 L14 7 L14 18 L2 18 L2 7 Z"
                fill="#ffffff"
                stroke="#b1b7c2"
                strokeWidth="1"
              />
              {/* Liquid Level inside bottle (#dff5ee) */}
              <rect x="3.5" y="10" width="9" height="7" rx="1" fill="#dff5ee" />
              {/* Dosage Measurement Ticks */}
              <line x1="4" y1="12" x2="7" y2="12" stroke="#087f68" strokeWidth="0.8" />
              <line x1="4" y1="14" x2="6" y2="14" stroke="#087f68" strokeWidth="0.8" />
              <line x1="4" y1="16" x2="8" y2="16" stroke="#087f68" strokeWidth="0.8" />
            </g>

            {/* Medicine 4: Ready-to-Pack Verified Carton (Ace Plus) */}
            <g transform="translate(176, 35)">
              <rect x="0" y="0" width="24" height="14" rx="2" fill="#ffffff" stroke="#087f68" strokeWidth="1" />
              <rect x="2" y="2" width="7" height="10" rx="1" fill="#dff5ee" />
              {/* Mini Barcode */}
              <line x1="12" y1="4" x2="12" y2="10" stroke="#087f68" strokeWidth="0.8" />
              <line x1="14" y1="4" x2="14" y2="10" stroke="#087f68" strokeWidth="0.6" />
              <line x1="16" y1="4" x2="16" y2="10" stroke="#087f68" strokeWidth="1" />
              <line x1="18" y1="4" x2="18" y2="10" stroke="#087f68" strokeWidth="0.8" />
              <line x1="20" y1="4" x2="20" y2="10" stroke="#087f68" strokeWidth="0.6" />
            </g>
          </g>

          {/* ======================================================== */}
          {/* 3. PHARMACY ASSISTANT (BAG PACKING - RIGHTMOST)          */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut", delay: 0.2 }}
          >
            {/* Assistant Legs & Shoes */}
            <line x1="288" y1="52" x2="282" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="296" y1="52" x2="302" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="280" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="304" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Assistant Uniform (#dff5ee scrub with #087f68 trim) */}
            <path
              d="M284 31 L300 31 L303 53 L281 53 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />

            {/* Prescription Takeaway Bag (#ffffff with #087f68 logo & handle) */}
            <path
              d="M250 42 L274 42 L272 66 L252 66 Z"
              fill="#ffffff"
              stroke="#b1b7c2"
              strokeWidth="1.2"
            />
            {/* Bag Handle */}
            <path
              d="M257 42 C257 37, 267 37, 267 42"
              stroke="#087f68"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Shusrusha Green Cross on Bag */}
            <path
              d="M262 49 L262 57 M258 53 L266 53"
              stroke="#087f68"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Verified Green Ribbon Seal on Bag */}
            <rect x="256" y="60" width="12" height="3" rx="1.5" fill="#dff5ee" stroke="#087f68" strokeWidth="0.8" />

            {/* Assistant Arms Placing Items into Bag */}
            <path
              d="M285 36 L270 42"
              stroke="#dff5ee"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M285 36 L270 42"
              stroke="#087f68"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="270" cy="42" r="2.5" fill="#087f68" />

            {/* Assistant Head & Cap */}
            <circle cx="292" cy="18" r="7" fill="#087f68" />
            <rect x="290" y="19" width="7" height="4" rx="1.5" fill="#dff5ee" />
            <path d="M285 18 C285 11, 299 11, 299 18 Z" fill="#dff5ee" />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
