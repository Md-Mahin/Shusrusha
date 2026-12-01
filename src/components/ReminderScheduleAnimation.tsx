import { motion } from "motion/react";
import { Bell } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ReminderScheduleAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FCFAF5] border border-[#F5E6CC] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#D97706 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
            <Bell size={14} className="text-amber-600 fill-amber-600" />
            <span>{t("Automated Health Schedule Hub", "স্বয়ংক্রিয় স্বাস্থ্য সময়সূচি কেন্দ্র")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Vaccination Alerts, Doctor Visits & Medication Alarms", "টিকার তারিখ, ডাক্তার সাক্ষাৎ ও ওষুধের সতর্কবার্তা")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Personalized timeline for your upcoming WHO pediatric & adult immunization dates, confirmed clinic appointments, and automated daily prescription dose reminders.", "আপনার আসন্ন টিকা, নিশ্চিত অ্যাপয়েন্টমেন্ট এবং দৈনিক ওষুধ সেবনের সময়সূচি এক নজরে দেখুন।")}
          </p>
        </div>

        {/* Center / Right Animated Calendar Clock, Ringing Bell & Dose Tracker SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#FCEFD8" />

            {/* 1. CENTRAL TICKING CLOCK & CALENDAR HYBRID */}
            <g transform="translate(145, 24)">
              {/* Outer Clock Body / Rim */}
              <circle cx="45" cy="45" r="42" fill="#FFFFFF" stroke="#087F68" strokeWidth="3" />
              <circle cx="45" cy="45" r="37" fill="#F0FAF6" />

              {/* Hour Markers */}
              <circle cx="45" cy="13" r="1.75" fill="#087F68" />
              <circle cx="77" cy="45" r="1.75" fill="#087F68" />
              <circle cx="45" cy="77" r="1.75" fill="#087F68" />
              <circle cx="13" cy="45" r="1.75" fill="#087F68" />

              {/* Hour Hand (Pointing towards 10:30 appointment) */}
              <line
                x1="45"
                y1="45"
                x2="28"
                y2="28"
                stroke="#172D2A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Moving Minute Hand */}
              <g transform="translate(45, 45)">
                <motion.g
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "50% 50%", transformBox: "fill-box" }}
                >
                  {/* Symmetric bounding-box anchor keeps rotation locked cleanly to (0,0) */}
                  <circle cx="0" cy="0" r="24" fill="transparent" />
                  <line
                    x1="0"
                    y1="0"
                    x2="16"
                    y2="-17"
                    stroke="#087F68"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.g>
              </g>

              {/* Center Pin */}
              <circle cx="45" cy="45" r="3.5" fill="#F59E0B" />

              {/* Sub-label: TODAY'S DATE */}
              <rect x="25" y="60" width="40" height="12" rx="3" fill="#DFF5EE" stroke="#087F68" strokeWidth="0.8" />
              <text x="45" y="69" textAnchor="middle" fill="#087F68" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">
                DEC 2026
              </text>
            </g>

            {/* 2. RINGING GOLDEN NOTIFICATION BELL (Left) */}
            <motion.g
              animate={{
                rotate: [-8, 8, -8],
                y: [-2, 2, -2]
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "85px 35px" }}
            >
              <g transform="translate(65, 30)">
                {/* Bell Hanger Ring */}
                <circle cx="20" cy="8" r="4.5" stroke="#D97706" strokeWidth="1.5" fill="none" />

                {/* Bell Body */}
                <path
                  d="M9 28 C9 15, 14 10, 20 10 C26 10, 31 15, 31 28 L35 34 L5 34 Z"
                  fill="#FBBF24"
                  stroke="#D97706"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                {/* Bell Rim */}
                <rect x="3" y="34" width="34" height="4" rx="2" fill="#F59E0B" stroke="#D97706" strokeWidth="1.2" />

                {/* Bell Clapper */}
                <circle cx="20" cy="38" r="3" fill="#D97706" />

                {/* Ringing Soundwaves */}
                <motion.path
                  d="M0 18 C-4 22, -4 28, 0 32"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
                <motion.path
                  d="M40 18 C44 22, 44 28, 40 32"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
              </g>
            </motion.g>

            {/* 3. VACCINE APPOINTMENT TAG (Left Bottom Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(12, 75)">
                <rect x="0" y="0" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <circle cx="14" cy="14" r="5" fill="#DFF5EE" />
                <path d="M12 14 L13.5 15.5 L16 12" stroke="#087F68" strokeWidth="1.5" strokeLinecap="round" />
                <text x="62" y="13" textAnchor="middle" fill="#087F68" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  VACCINE · DEC 18
                </text>
                <text x="62" y="22" textAnchor="middle" fill="#4B5563" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  11:00 AM · EPI Center
                </text>
              </g>
            </motion.g>

            {/* 4. MEDICATION NEXT DOSE ALARM BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
              <g transform="translate(254, 40)">
                <rect x="0" y="0" width="116" height="34" rx="8" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
                <circle cx="16" cy="17" r="6" fill="#FDF2F4" />
                {/* Mini Pill Symbol inside icon */}
                <rect x="13" y="14" width="6" height="6" rx="2" fill="#E11D48" />
                <text x="66" y="15" textAnchor="middle" fill="#E11D48" fontSize="8" fontWeight="900" fontFamily="sans-serif">
                  NEXT DOSE: 2:00 PM
                </text>
                <text x="66" y="26" textAnchor="middle" fill="#4B5563" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                  Napa Extend · 1 Tab
                </text>
              </g>
            </motion.g>

            {/* 5. FLOATING CAPSULE & SYRINGE VACCINE DROPLET */}
            <motion.g
              animate={{
                y: [-4, 6, -4],
                rotate: [15, -10, 15]
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "265px 95px" }}
            >
              <g transform="translate(260, 88)">
                <path d="M0 12 V6 A6 6 0 0 1 12 6 V12 Z" fill="#087F68" />
                <path d="M0 12 H12 V18 A6 6 0 0 1 0 18 Z" fill="#FFFFFF" />
                <rect x="0" y="0" width="12" height="24" rx="6" stroke="#087F68" strokeWidth="1" fill="none" />
                <circle cx="6" cy="6" r="1.5" fill="#FFF" opacity="0.6" />
              </g>
            </motion.g>

            <motion.g
              animate={{
                y: [4, -4, 4],
                rotate: [-20, 10, -20]
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              style={{ transformOrigin: "320px 98px" }}
            >
              <g transform="translate(315, 92)">
                <path d="M0 10 V5 A5 5 0 0 1 10 5 V10 Z" fill="#F59E0B" />
                <path d="M0 10 H10 V15 A5 5 0 0 1 0 15 Z" fill="#E11D48" />
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
