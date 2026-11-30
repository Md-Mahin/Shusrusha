import ReviewSystem from "../components/ReviewSystem";
import DoctorQualityAuditAnimation from "../components/DoctorQualityAuditAnimation";

export default function DoctorReviews() {
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Clinical Quality Audit & Reviews Banner */}
      <DoctorQualityAuditAnimation />

      <ReviewSystem
        currentRole="Doctor"
        title="Doctor Quality Audit & Patient Feedback Center"
        subtitle="Manage verified audits of pharmacies and drug suppliers given by you, alongside consultation ratings that your patients have given you."
      />
    </div>
  );
}
