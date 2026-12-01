import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function HospitalTransitAnimation({ className = "h-24 sm:h-28" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <div
      className={`relative w-full ${className} rounded-2xl overflow-hidden border border-[#dff5ee] bg-white shadow-xs select-none`}
      style={{ backgroundColor: "#ffffff", borderColor: "#dff5ee" }}
      aria-label="Medical team transporting patient on a stretcher animation"
    >
      {/* Background Corridor Perspective & Hallway Rhythm */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-10 opacity-40">
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
        <div className="h-full w-px bg-[#dff5ee]" />
      </div>

      {/* Top Corridor Watermark & Care Status Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-3 sm:px-4 pt-2.5 pointer-events-none">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#087f68] animate-ping shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-wide text-[#087f68] uppercase font-mono truncate">
            {t("Shusrusha Emergency Corridor · Rapid Patient Transit")}
          </span>
        </div>

        {/* Top-Right Care Status Pill */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dff5ee] border border-[#087f68]/20 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#087f68]" />
          <span className="text-[9px] font-bold text-[#087f68] tracking-wide uppercase whitespace-nowrap">
            {t("Triage Team Active")}
          </span>
        </div>
      </div>

      {/* Bottom Floor Line & Pulse Track */}
      <div className="absolute bottom-3 left-0 right-0 h-[2px] bg-[#b1b7c2]/40" />

      {/* Ambient ECG Rhythm Wave Running on Floor */}
      <svg
        className="absolute bottom-1 left-0 w-full h-6 pointer-events-none opacity-25"
        preserveAspectRatio="none"
        viewBox="0 0 1000 24"
      >
        <path
          d="M0,12 L200,12 L210,4 L215,20 L220,2 L225,18 L230,12 L450,12 L460,4 L465,20 L470,2 L475,18 L480,12 L700,12 L710,4 L715,20 L720,2 L725,18 L730,12 L1000,12"
          fill="none"
          stroke="#087f68"
          strokeWidth="1.5"
        />
      </svg>

      {/* Animated Medical Team (2 Doctors, 1 Nurse, 1 Patient on Stretcher) */}
      <motion.div
        className="absolute bottom-1 flex items-end will-change-transform"
        initial={{ x: "-360px" }}
        animate={{ x: "calc(100vw + 60px)" }}
        transition={{
          repeat: Infinity,
          duration: 11,
          ease: "linear",
        }}
      >
        <svg
          viewBox="0 0 350 82"
          className="w-[350px] h-[82px] overflow-visible"
          fill="none"
        >
          {/* ======================================================== */}
          {/* 1. DOCTOR 2 (REAR PUSHER - LEFTMOST)                      */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
          >
            {/* Doctor 2 Legs (Pants: #087f68, Shoes: #ffffff) */}
            <line x1="28" y1="52" x2="22" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="36" y1="52" x2="42" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="20" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="44" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Doctor 2 Torso & White Coat */}
            <path
              d="M24 30 L40 30 L43 54 L21 54 Z"
              fill="#ffffff"
              stroke="#b1b7c2"
              strokeWidth="1.2"
            />
            {/* Emerald Scrubs Inside */}
            <path d="M29 30 L35 30 L34 40 L30 40 Z" fill="#087f68" />

            {/* Doctor 2 Arms pushing Stretcher Handle forward */}
            <path
              d="M32 35 L52 41 L65 42"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M32 35 L52 41 L65 42"
              stroke="#b1b7c2"
              strokeWidth="1"
              fill="none"
            />
            {/* Gloves / Hands gripping handle */}
            <circle cx="65" cy="42" r="3" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />

            {/* Stethoscope */}
            <path
              d="M28 26 C28 34, 36 34, 36 26"
              stroke="#087f68"
              strokeWidth="1.2"
              fill="none"
            />

            {/* Doctor 2 Head */}
            <circle cx="32" cy="18" r="7" fill="#087f68" />
            {/* Surgical Mask */}
            <rect x="29" y="19" width="7" height="4" rx="1.5" fill="#dff5ee" />
            {/* Surgical Cap */}
            <path d="M25 18 C25 11, 39 11, 39 18 Z" fill="#dff5ee" />
          </motion.g>

          {/* ======================================================== */}
          {/* 2. WHEELED STRETCHER & PATIENT (CENTER)                   */}
          {/* ======================================================== */}
          <g>
            {/* Rear Stretcher Push Handle */}
            <path
              d="M58 40 L66 42 L66 48"
              stroke="#b1b7c2"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* IV Pole & Drip Bag */}
            <line x1="74" y1="10" x2="74" y2="48" stroke="#b1b7c2" strokeWidth="2" strokeLinecap="round" />
            <path d="M70 12 C70 9, 78 9, 78 12" stroke="#b1b7c2" strokeWidth="1.5" fill="none" />
            {/* IV Fluid Bag (#ffffff body, #087f68 liquid, #b1b7c2 outline) */}
            <rect x="69.5" y="12" width="9" height="13" rx="2.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <rect x="71" y="16" width="6" height="7" rx="1" fill="#087f68" />
            {/* Tube connecting to patient arm */}
            <path
              d="M74 25 C74 34, 95 36, 112 43"
              stroke="#087f68"
              strokeWidth="1"
              strokeDasharray="3 2"
              fill="none"
            />
            {/* Animated dripping bubble */}
            <motion.circle
              cx="74"
              cy="27"
              r="1"
              fill="#087f68"
              animate={{ y: [0, 6], opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.9, ease: "easeIn" }}
            />

            {/* Stretcher Undercarriage X-Frame */}
            <line x1="88" y1="50" x2="182" y2="67" stroke="#b1b7c2" strokeWidth="2" />
            <line x1="182" y1="50" x2="88" y2="67" stroke="#b1b7c2" strokeWidth="2" />
            <line x1="82" y1="67" x2="188" y2="67" stroke="#b1b7c2" strokeWidth="2.5" strokeLinecap="round" />

            {/* Central Hydraulic Lift Cylinder */}
            <rect x="132" y="50" width="6" height="17" rx="1.5" fill="#dff5ee" stroke="#b1b7c2" strokeWidth="1" />

            {/* Caster Wheel Mounts */}
            <line x1="88" y1="67" x2="88" y2="70" stroke="#b1b7c2" strokeWidth="2.5" />
            <line x1="182" y1="67" x2="182" y2="70" stroke="#b1b7c2" strokeWidth="2.5" />

            {/* Rear Caster Wheel (Spinning in-place on floor mount) */}
            <g transform="translate(88, 72)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="5.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="2" />
                <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#b1b7c2" strokeWidth="1" />
                <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#b1b7c2" strokeWidth="1" />
                <circle cx="0" cy="0" r="2" fill="#087f68" />
              </motion.g>
            </g>

            {/* Front Caster Wheel (Spinning in-place on floor mount) */}
            <g transform="translate(182, 72)">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
              >
                <circle cx="0" cy="0" r="5.5" fill="#ffffff" stroke="#b1b7c2" strokeWidth="2" />
                <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#b1b7c2" strokeWidth="1" />
                <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#b1b7c2" strokeWidth="1" />
                <circle cx="0" cy="0" r="2" fill="#087f68" />
              </motion.g>
            </g>

            {/* Stretcher Bed Mattress & Base */}
            <rect
              x="66"
              y="45"
              width="138"
              height="6"
              rx="3"
              fill="#087f68"
              stroke="#ffffff"
              strokeWidth="1"
            />

            {/* Stretcher Side Rail */}
            <line x1="102" y1="41" x2="184" y2="41" stroke="#b1b7c2" strokeWidth="2" strokeLinecap="round" />
            <line x1="124" y1="41" x2="124" y2="45" stroke="#b1b7c2" strokeWidth="1.5" />
            <line x1="162" y1="41" x2="162" y2="45" stroke="#b1b7c2" strokeWidth="1.5" />

            {/* Front Pull Handle / Tow Bar */}
            <path
              d="M204 48 L210 44 L218 42"
              stroke="#b1b7c2"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* ================= PATIENT ON STRETCHER ================= */}
            {/* White Soft Pillow */}
            <ellipse cx="80" cy="42" rx="9" ry="4.5" fill="#ffffff" stroke="#dff5ee" strokeWidth="1.2" />

            {/* Patient Head */}
            <circle cx="84" cy="39" r="6" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />
            {/* Patient Hair */}
            <path d="M78 38 C79 33, 87 33, 89 36" fill="#087f68" />

            {/* Patient Blanket Body (#dff5ee with #ffffff folded sheet) */}
            <path
              d="M91 43 L198 43 C202 43, 203 47, 200 48 L91 48 Z"
              fill="#dff5ee"
              stroke="#b1b7c2"
              strokeWidth="1"
            />
            {/* White Folded Bed Sheet Edge at Chest */}
            <rect x="91" y="42" width="16" height="4" rx="1.5" fill="#ffffff" stroke="#087f68" strokeWidth="0.8" />
            {/* Patient Arm resting gently */}
            <path d="M97 44 C104 46, 110 46, 114 44" stroke="#087f68" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* ======================================================== */}
          {/* 3. NURSE (WALKING ALONGSIDE STRETCHER)                    */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2.5, 0] }}
            transition={{ repeat: Infinity, duration: 0.42, ease: "easeInOut", delay: 0.15 }}
          >
            {/* Nurse Legs (Pants: #dff5ee, Shoes: #087f68) */}
            <line x1="138" y1="52" x2="132" y2="70" stroke="#087f68" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="144" y1="52" x2="149" y2="70" stroke="#087f68" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="130" cy="72" rx="3.5" ry="1.8" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="151" cy="72" rx="3.5" ry="1.8" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Nurse Scrub Top */}
            <path
              d="M134 31 L148 31 L151 52 L131 52 Z"
              fill="#dff5ee"
              stroke="#087f68"
              strokeWidth="1"
            />

            {/* Nurse Holding Medical Tablet / Vitals Monitor */}
            <rect x="146" y="33" width="13" height="16" rx="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <rect x="148" y="35" width="9" height="7" rx="1" fill="#087f68" />
            {/* Tiny Vitals Wave on Tablet Screen */}
            <path
              d="M149 38 L151 38 L152 36 L153 40 L154 38 L156 38"
              stroke="#ffffff"
              strokeWidth="0.8"
              fill="none"
            />
            {/* Nurse Hands on Tablet */}
            <circle cx="147" cy="44" r="2.5" fill="#087f68" />
            <circle cx="158" cy="44" r="2.5" fill="#087f68" />

            {/* Nurse Head */}
            <circle cx="141" cy="18" r="6.5" fill="#087f68" />
            {/* Nurse White Cap with Emerald Cross */}
            <path d="M136 15 L146 15 L144 11 L138 11 Z" fill="#ffffff" stroke="#b1b7c2" strokeWidth="0.8" />
            <rect x="140" y="12" width="2" height="2" fill="#087f68" />
          </motion.g>

          {/* ======================================================== */}
          {/* 4. DOCTOR 1 (LEAD GUIDE / FRONT PULLER - RIGHTMOST)       */}
          {/* ======================================================== */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut", delay: 0.25 }}
          >
            {/* Doctor 1 Legs (Pants: #087f68, Shoes: #ffffff) */}
            <line x1="230" y1="52" x2="223" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <line x1="238" y1="52" x2="246" y2="70" stroke="#087f68" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="221" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />
            <ellipse cx="248" cy="72" rx="4" ry="2" fill="#ffffff" stroke="#b1b7c2" strokeWidth="1" />

            {/* Doctor 1 Torso & White Coat */}
            <path
              d="M225 30 L241 30 L244 54 L222 54 Z"
              fill="#ffffff"
              stroke="#b1b7c2"
              strokeWidth="1.2"
            />
            {/* Emerald Scrubs Inside */}
            <path d="M230 30 L236 30 L235 40 L231 40 Z" fill="#087f68" />

            {/* Stethoscope */}
            <path
              d="M229 26 C229 34, 237 34, 237 26"
              stroke="#087f68"
              strokeWidth="1.2"
              fill="none"
            />

            {/* Left Arm Reaching Back to Pull Stretcher Handle */}
            <path
              d="M231 35 L222 41 L217 42"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M231 35 L222 41 L217 42"
              stroke="#b1b7c2"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="217" cy="42" r="3" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />

            {/* Right Arm swinging forward naturally */}
            <path
              d="M238 35 L247 43"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="247" cy="43" r="2.5" fill="#dff5ee" stroke="#087f68" strokeWidth="1" />

            {/* Doctor 1 Head */}
            <circle cx="233" cy="18" r="7" fill="#087f68" />
            {/* Surgical Mask */}
            <rect x="231" y="19" width="7" height="4" rx="1.5" fill="#dff5ee" />
            {/* Doctor Hair / Cap */}
            <path d="M226 18 C226 11, 240 11, 240 18 Z" fill="#dff5ee" />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
