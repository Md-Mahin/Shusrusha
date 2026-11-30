import ReviewSystem from "../components/ReviewSystem";

export default function DoctorReviews() {
  return (
    <div className="space-y-6">
      <ReviewSystem
        currentRole="Doctor"
        title="Doctor Quality Audit & Review Center"
        subtitle="Evaluate cold-chain compliance of medicine pharmacies, pharmaceutical manufacturer batch efficacy, and inspect patient feedback on OPD consultations."
      />
    </div>
  );
}
