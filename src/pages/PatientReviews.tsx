import ReviewSystem from "../components/ReviewSystem";
import ReviewNetworkAnimation from "../components/ReviewNetworkAnimation";

export default function PatientReviews() {
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Ratings & Reviews Trust Banner */}
      <ReviewNetworkAnimation />

      <ReviewSystem
        currentRole="Patient"
        title="My Verified Healthcare Reviews"
        subtitle="Manage and track reviews submitted by you for pharmacies, drug suppliers, emergency ambulances, and doctors."
      />
    </div>
  );
}
