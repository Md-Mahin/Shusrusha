import ReviewSystem from "../components/ReviewSystem";
import ReviewNetworkAnimation from "../components/ReviewNetworkAnimation";
import { useLanguage } from "../context/LanguageContext";

export default function PatientReviews() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Ratings & Reviews Trust Banner */}
      <ReviewNetworkAnimation />

      <ReviewSystem
        currentRole="Patient"
        title={t("My Verified Healthcare Reviews")}
        subtitle={t(
          "Manage and track reviews submitted by you for pharmacies, drug suppliers, emergency ambulances, and doctors.",
          "ফার্মেসি, ওষুধ সরবরাহকারী, জরুরি অ্যাম্বুলেন্স এবং ডাক্তারদের উদ্দেশ্যে আপনার দেওয়া রিভিউগুলো দেখুন ও পরিচালনা করুন।"
        )}
      />
    </div>
  );
}
