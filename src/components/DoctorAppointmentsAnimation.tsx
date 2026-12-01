import { motion } from "motion/react";
import { Calendar } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function DoctorAppointmentsAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FBFBFE] border border-[#DDDDF8] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#4F46E5 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
            <Calendar size={14} className="text-indigo-600" />
            <span>{t("Consultation Queue & Emergency Triage", "পরামর্শ সারি ও জরুরি ট্রায়াজ")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Out-Patient Bookings & Clinical Triage Matrix", "বহির্বিভাগ বুকিং ও ক্লিনিক্যাল ট্রায়াজ")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Real-time emergency priority classification (Red · Yellow · Green), verified appointment slots, and scheduled tele-medicine queues.", "তাৎক্ষণিক জরুরি অগ্রাধিকার বিন্যাস (লাল · হলুদ · সবুজ), যাচাইকৃত অ্যাপয়েন্টমেন্ট স্লট ও টেলি-মেডিসিন তালিকা।")}
          </p>
        </div>

        {/* Center / Right Animated Triage Signal, Appointment Flip-Pad & Token SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#EAEAF9" />

            {/* 1. CLINICAL APPOINTMENT CALENDAR PAD (Center-Left) */}
            <g transform="translate(130, 22)">
              {/* Pad Base */}
              <rect x="0" y="8" width="76" height="74" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
              {/* Pad Top Binder */}
              <rect x="0" y="8" width="76" height="18" rx="4" fill="#4F46E5" />
              <circle cx="20" cy="17" r="2.5" fill="#FFFFFF" />
              <circle cx="56" cy="17" r="2.5" fill="#FFFFFF" />

              {/* Date & Time Text inside Calendar */}
              <text x="38" y="44" textAnchor="middle" fill="#1E1B4B" fontSize="18" fontWeight="900" fontFamily="sans-serif">
                29
              </text>
              <text x="38" y="58" textAnchor="middle" fill="#6366F1" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
                NOV · SUNDAY
              </text>

              {/* Queue Progress Bar */}
              <rect x="12" y="66" width="52" height="6" rx="3" fill="#EEF2FF" />
              <rect x="12" y="66" width="34" height="6" rx="3" fill="#10B981" />
            </g>

            {/* 2. THREE-TIER TRIAGE SIGNAL TOWER (Center-Right) */}
            <g transform="translate(225, 20)">
              {/* Triage Tower Case */}
              <rect x="0" y="4" width="30" height="78" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="2" />

              {/* RED TIER: Critical / Emergency */}
              <motion.circle
                cx="15"
                cy="18"
                r="7"
                fill="#EF4444"
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle cx="15" cy="18" r="3" fill="#FEE2E2" />

              {/* YELLOW TIER: Urgent */}
              <motion.circle
                cx="15"
                cy="42"
                r="6.5"
                fill="#F59E0B"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              />

              {/* GREEN TIER: Routine Stable */}
              <motion.circle
                cx="15"
                cy="66"
                r="6.5"
                fill="#10B981"
                animate={{ opacity: [0.9, 0.4, 0.9] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              />
            </g>

            {/* 3. TRIAGE SIGNAL SYSTEM BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#EEF2FF" />
                <circle cx="13" cy="17" r="2.5" fill="#EF4444" />
                <text x="24" y="14.5" textAnchor="start" fill="#312E81" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  TRIAGE: RED / YLW / GRN
                </text>
                <text x="24" y="25" textAnchor="start" fill="#6366F1" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  2 Urgent · 12 Stable OPD
                </text>
              </g>
            </motion.g>

            {/* 4. CURRENT PATIENT TOKEN BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  TOKEN: #TK-04
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Mahin R. · 10:30 AM
                </text>
              </g>
            </motion.g>

            {/* 5. LIVE PULSE RING BEACON */}
            <motion.circle
              cx="240"
              cy="38"
              r="18"
              stroke="#EF4444"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [18, 32], opacity: [0.6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
