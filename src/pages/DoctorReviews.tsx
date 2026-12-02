import ReviewSystem from "../components/ReviewSystem";
import DoctorQualityAuditAnimation from "../components/DoctorQualityAuditAnimation";

export default function DoctorReviews() {
  return (
    <div className="space-y-4">
      {/* 0. Top Animated Clinical Quality Audit & Reviews Banner */}
      <DoctorQualityAuditAnimation />

      <ReviewSystem
        currentRole="Doctor"
        subtitle=""
        hideHeaderTitle
      />
    </div>
  );
}
