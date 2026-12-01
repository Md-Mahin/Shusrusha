import ReviewSystem from "../components/ReviewSystem";
import DoctorQualityAuditAnimation from "../components/DoctorQualityAuditAnimation";
import { useLanguage } from "../context/LanguageContext";

export default function DoctorReviews() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Clinical Quality Audit & Reviews Banner */}
      <DoctorQualityAuditAnimation />

      <ReviewSystem
        currentRole="Doctor"
        title={t("Doctor Quality Audit & Patient Feedback Center")}
        subtitle={t(
          "Manage verified audits of pharmacies and drug suppliers given by you, alongside consultation ratings that your patients have given you.",
          "ফার্মেসি ও ওষুধ সরবরাহকারীদের মান নিয়ে আপনার দেওয়া অডিট এবং আপনার রোগীদের দেওয়া পরামর্শ রেটিং পরিচালনা করুন।"
        )}
      />
    </div>
  );
}
