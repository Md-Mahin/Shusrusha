import ReviewSystem from "../components/ReviewSystem";
import AmbulancePatientReviewsAnimation from "../components/AmbulancePatientReviewsAnimation";
import { Star, ShieldCheck, Clock, Gauge } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function AmbulanceReviews() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Ambulance Verified Reviews & Trust Banner */}
      <AmbulancePatientReviewsAnimation />

      {/* Ambulance Performance Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>{t("Overall Service Rating")}</span>
            <Star size={16} className="text-amber-400 fill-amber-400" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">4.9 / 5.0</div>
          <p className="text-[11px] text-[#087F68] font-bold">{t("Based on 92 verified patient dispatches", "৯২টি যাচাইকৃত জরুরি ট্রিপের ভিত্তিতে")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>{t("Average Emergency ETA")}</span>
            <Clock size={16} className="text-blue-500" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">{t("7.8 Mins", "৭.৮ মিনিট")}</div>
          <p className="text-[11px] text-blue-600 font-bold">{t("Dhanmondi / DMCH corridor", "ধানমন্ডি / ঢামেক করিডোর")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>{t("Oxygen & Life Support")}</span>
            <Gauge size={16} className="text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">{t("100% Pass", "১০০% উত্তীর্ণ")}</div>
          <p className="text-[11px] text-emerald-600 font-bold">{t("Flowmeters & ventilator certified", "ফ্লোমিটার ও ভেন্টিলেটর সনদপ্রাপ্ত")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>{t("Metered Fare Trust")}</span>
            <ShieldCheck size={16} className="text-purple-500" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">{t("Zero Surge", "নির্ধারিত ভাড়া")}</div>
          <p className="text-[11px] text-purple-600 font-bold">{t("Strict government gazetted rates", "সরকারি নির্ধারিত ভাড়া অনুসরণ")}</p>
        </div>
      </div>

      {/* Incoming Patient Feedback Feed (Read-Only for Ambulances) */}
      <ReviewSystem
        currentRole="Ambulance"
        lockedCategory="ambulance"
        allowWriteReview={false}
        title={t("Patient Emergency Feedback & Ratings")}
        subtitle={t(
          "Transparent ratings submitted exclusively by patients and emergency callers. Ambulance services are service providers and cannot submit reviews.",
          "শুধুমাত্র রোগী ও জরুরি কলারদের দেওয়া স্বচ্ছ রেটিং। অ্যাম্বুলেন্স সেবাদানকারীরা কোনো রিভিউ দিতে পারে না।"
        )}
      />
    </div>
  );
}
