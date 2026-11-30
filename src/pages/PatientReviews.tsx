import ReviewSystem from "../components/ReviewSystem";
import ReviewNetworkAnimation from "../components/ReviewNetworkAnimation";

export default function PatientReviews() {
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Ratings & Reviews Trust Banner */}
      <ReviewNetworkAnimation />

      <ReviewSystem
        currentRole="Patient"
        title="Community Healthcare Ratings & Reviews"
        subtitle="Read and submit verified feedback on local pharmacies, medicine suppliers, hospital emergency ambulances, and specialist doctors."
      />
    </div>
  );
}
