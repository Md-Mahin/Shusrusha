import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ReviewNetworkAnimation() {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#FFFDF5] border border-[#FDE68A] rounded-3xl p-4 sm:p-6 overflow-hidden relative shadow-2xs">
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
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span>{t("Healthcare Trust & Verification Network", "স্বাস্থ্যসেবা আস্থা ও যাচাইকরণ নেটওয়ার্ক")}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#172D2A]">
            {t("Patient Verified Ratings & Quality Verification", "রোগীর যাচাইকৃত রেটিং ও মান নিশ্চিতকরণ")}
          </h3>
          <p className="text-xs text-gray-600 max-w-md">
            {t("Read transparent, firsthand patient reviews on pharmacy medicine cold-chain storage, emergency ambulance speeds, and specialist doctor consultations.", "ফার্মেসির ওষুধ সংরক্ষণ, জরুরি অ্যাম্বুলেন্স সেবা এবং বিশেষজ্ঞ ডাক্তারদের স্বচ্ছ রিভিউ দেখুন।")}
          </p>
        </div>

        {/* Center / Right Animated 5 Golden Stars, Verified Shield & Speech Bubbles SVG */}
        <div className="w-full md:w-auto flex items-center justify-center">
          <svg
            viewBox="0 0 380 140"
            className="w-full max-w-[360px] h-[120px] select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="190" cy="126" rx="130" ry="8" fill="#FEF3C7" />

            {/* 1. CENTRAL VERIFIED QUALITY SHIELD */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "190px 65px" }}
            >
              <g transform="translate(162, 32)">
                {/* Shield Body */}
                <path
                  d="M28 4 L54 14 C54 44, 28 58, 28 58 C28 58, 2 44, 2 14 Z"
                  fill="#FFFFFF"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                {/* Inner Shield Fill */}
                <path
                  d="M28 8 L49 17 C49 42, 28 53, 28 53 C28 53, 7 42, 7 17 Z"
                  fill="#FEF3C7"
                />

                {/* Big Golden Star inside Shield */}
                <g transform="translate(16, 20)">
                  <polygon
                    points="12,2 15,9 23,10 17,16 19,23 12,19 5,23 7,16 1,10 9,9"
                    fill="#F59E0B"
                    stroke="#D97706"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Bottom Verification Check Badge */}
                <circle cx="28" cy="50" r="7" fill="#10B981" />
                <path
                  d="M24 50 L27 53 L32 47"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </motion.g>

            {/* 2. ARCH OF 5 GOLDEN STARS ILLUMINATING IN SEQUENCE */}
            <g transform="translate(95, 20)">
              {/* Star 1 */}
              <motion.g
                animate={{ scale: [1, 1.25, 1], y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                style={{ transformOrigin: "10px 10px" }}
              >
                <polygon
                  points="10,2 12,7 18,8 14,13 15,19 10,16 5,19 6,13 2,8 8,7"
                  fill="#F59E0B"
                />
              </motion.g>

              {/* Star 2 */}
              <motion.g
                animate={{ scale: [1, 1.25, 1], y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                style={{ transformOrigin: "42px 6px" }}
              >
                <polygon
                  points="42,-2 44,3 50,4 46,9 47,15 42,12 37,15 38,9 34,4 40,3"
                  fill="#F59E0B"
                />
              </motion.g>

              {/* Star 3 (Apex) */}
              <motion.g
                animate={{ scale: [1, 1.3, 1], y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                style={{ transformOrigin: "95px 0px" }}
              >
                <polygon
                  points="95,-8 97,-3 103,-2 99,3 100,9 95,6 90,9 91,3 87,-2 93,-3"
                  fill="#F59E0B"
                />
              </motion.g>

              {/* Star 4 */}
              <motion.g
                animate={{ scale: [1, 1.25, 1], y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                style={{ transformOrigin: "148px 6px" }}
              >
                <polygon
                  points="148,-2 150,3 156,4 152,9 153,15 148,12 143,15 144,9 140,4 146,3"
                  fill="#F59E0B"
                />
              </motion.g>

              {/* Star 5 */}
              <motion.g
                animate={{ scale: [1, 1.25, 1], y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
                style={{ transformOrigin: "180px 10px" }}
              >
                <polygon
                  points="180,2 182,7 188,8 184,13 185,19 180,16 175,19 176,13 172,8 178,7"
                  fill="#F59E0B"
                />
              </motion.g>
            </g>

            {/* 3. REVIEW SPEECH BUBBLE 1 (Left: "Authentic Meds") */}
            <motion.g
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <g transform="translate(16, 48)">
                <rect x="0" y="0" width="108" height="34" rx="8" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
                <path d="M86 34 L96 42 L92 34 Z" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" strokeLinejoin="round" />
                <line x1="85" y1="34" x2="93" y2="34" stroke="#FFFFFF" strokeWidth="2" />
                <text x="54" y="16" textAnchor="middle" fill="#172D2A" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
                  &quot;Authentic Meds&quot;
                </text>
                <text x="54" y="27" textAnchor="middle" fill="#F59E0B" fontSize="8" fontWeight="700" fontFamily="sans-serif">
                  ★ ★ ★ ★ ★
                </text>
              </g>
            </motion.g>

            {/* 4. REVIEW SPEECH BUBBLE 2 (Right: "Fast 8m Arrival") */}
            <motion.g
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <g transform="translate(254, 48)">
                <rect x="0" y="0" width="110" height="34" rx="8" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" />
                <path d="M22 34 L12 42 L16 34 Z" fill="#FFFFFF" stroke="#087F68" strokeWidth="1.5" strokeLinejoin="round" />
                <line x1="15" y1="34" x2="23" y2="34" stroke="#FFFFFF" strokeWidth="2" />
                <text x="55" y="16" textAnchor="middle" fill="#172D2A" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
                  &quot;Fast 8m Arrival&quot;
                </text>
                <text x="55" y="27" textAnchor="middle" fill="#087F68" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">
                  ✓ Verified Patient
                </text>
              </g>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}
