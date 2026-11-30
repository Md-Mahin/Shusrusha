import ReviewSystem from "../components/ReviewSystem";

export default function PatientReviews() {
  return (
    <div className="space-y-6">
      <ReviewSystem
        currentRole="Patient"
        title="Community Healthcare Ratings & Reviews"
        subtitle="Read and submit verified feedback on local pharmacies, medicine suppliers, hospital emergency ambulances, and specialist doctors."
      />
    </div>
  );
}
