import ReviewSystem from "../components/ReviewSystem";
import AmbulancePatientReviewsAnimation from "../components/AmbulancePatientReviewsAnimation";
import { Star, ShieldCheck, Clock, Gauge } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function AmbulanceReviews() {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      {/* Top Animated Ambulance Verified Reviews & Trust Banner */}
      <AmbulancePatientReviewsAnimation />

      {/* Compact Single-Line Performance Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
              <Star size={17} className="fill-amber-500" />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">{t("Overall Rating")}</span>
          </div>
          <span className="text-2xl font-bold text-[#172D2A] shrink-0">4.9</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
              <Clock size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">{t("Avg Emergency ETA")}</span>
          </div>
          <span className="text-2xl font-bold text-[#172D2A] shrink-0">7.8m</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
              <Gauge size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">{t("Life Support")}</span>
          </div>
          <span className="text-2xl font-bold text-[#087F68] shrink-0">100%</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
              <ShieldCheck size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">{t("Metered Fare")}</span>
          </div>
          <span className="text-base font-bold text-purple-700 shrink-0">{t("No Surge")}</span>
        </div>
      </div>

      {/* Incoming Patient Feedback Feed (Read-Only for Ambulances) */}
      <ReviewSystem
        currentRole="Ambulance"
        lockedCategory="ambulance"
        allowWriteReview={false}
        hideHeaderTitle
      />
    </div>
  );
}
