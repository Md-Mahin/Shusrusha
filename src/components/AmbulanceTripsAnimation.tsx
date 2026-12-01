import { motion } from "motion/react";
import { Navigation } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function AmbulanceTripsAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#EFF6FF] border border-[#BFDBFE] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
      {/* Background ambient medical particles */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#2563EB 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Information Badge */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
            <Navigation size={14} className="text-blue-600" />
            <span>{t("GPS Emergency Telemetry & Navigation", "GPS জরুরি টেলিমেট্রি ও নেভিগেশন")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Live Dispatches & Green-Wave Transit Corridors", "লাইভ ডিসপ্যাচ ও দ্রুতগামী ট্রানজিট করিডোর")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Real-time turn-by-turn routing, live corridor traffic clearance, hospital handoff status, and government gazetted metered fare records.", "রিয়েল-টাইম রুট নির্দেশনা, করিডোরের যানজট পরিস্থিতি, হাসপাতালে হস্তান্তর এবং সরকারি নির্ধারিত ভাড়ার হিসাব।")}
          </p>
        </div>

        {/* Center / Right Animated GPS Route Waypoints, Pulsing Beacon & Road SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#DBEAFE" />

            {/* 1. CENTRAL GPS ROUTE MAP PATH & HOSPITAL BEACON */}
            <g transform="translate(140, 20)">
              {/* Road Map Grid Lines */}
              <rect x="0" y="4" width="100" height="82" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
              <line x1="8" y1="24" x2="92" y2="24" stroke="#EFF6FF" strokeWidth="1.5" />
              <line x1="8" y1="46" x2="92" y2="46" stroke="#EFF6FF" strokeWidth="1.5" />
              <line x1="8" y1="68" x2="92" y2="68" stroke="#EFF6FF" strokeWidth="1.5" />
              <line x1="30" y1="8" x2="30" y2="80" stroke="#EFF6FF" strokeWidth="1.5" />
              <line x1="68" y1="8" x2="68" y2="80" stroke="#EFF6FF" strokeWidth="1.5" />

              {/* High-Speed Green Wave Route Curve */}
              <motion.path
                d="M18 68 C34 68, 38 32, 60 32 C74 32, 78 50, 86 24"
                stroke="#10B981"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                animate={{ pathLength: [0.2, 1, 0.2] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Dashed Center Guide Line */}
              <path
                d="M18 68 C34 68, 38 32, 60 32 C74 32, 78 50, 86 24"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                strokeLinecap="round"
                fill="none"
              />

              {/* Starting GPS Point Pin (Pickup) */}
              <circle cx="18" cy="68" r="5" fill="#E11D48" />
              <circle cx="18" cy="68" r="2" fill="#FFFFFF" />

              {/* Destination Point Beacon (Hospital CCU) */}
              <g transform="translate(86, 24)">
                <motion.circle
                  cx="0"
                  cy="0"
                  r="7"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  fill="none"
                  animate={{ r: [7, 16], opacity: [0.8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
                <circle cx="0" cy="0" r="5.5" fill="#2563EB" />
                <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
              </g>

              {/* Sub-label: DHANMONDI -> DMCH */}
              <rect x="8" y="70" width="46" height="12" rx="3" fill="#EFF6FF" />
              <text x="31" y="79" textAnchor="middle" fill="#1E40AF" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">
                CCU CORRIDOR
              </text>
            </g>

            {/* 2. ROUTE 3.2 KM CCU BADGE (Left Float) */}
            <motion.g
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(10, 48)">
                <rect x="0" y="0" width="126" height="34" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="5" fill="#EFF6FF" />
                <circle cx="13" cy="17" r="2.5" fill="#2563EB" />
                <text x="24" y="14.5" textAnchor="start" fill="#1E40AF" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  ROUTE: 3.2 KM (CCU)
                </text>
                <text x="24" y="25" textAnchor="start" fill="#3B82F6" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Dhanmondi 27 → DMCH
                </text>
              </g>
            </motion.g>

            {/* 3. SPEED ETA 7.8 MINS BADGE (Right Float) */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(248, 45)">
                <rect x="0" y="0" width="124" height="34" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
                <circle cx="13" cy="17" r="6" fill="#ECFDF5" />
                <path d="M10 17 L12.5 19.5 L16.5 14.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                <text x="24" y="14.5" textAnchor="start" fill="#065F46" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
                  SPEED ETA: 7.8 MINS
                </text>
                <text x="24" y="25" textAnchor="start" fill="#047857" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
                  Green-Wave Clearance
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
