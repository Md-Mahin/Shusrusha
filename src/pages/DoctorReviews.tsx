import ReviewSystem from "../components/ReviewSystem";

export default function DoctorReviews() {
  return (
    <div className="space-y-6">
      <ReviewSystem
        currentRole="Doctor"
        title="Doctor Quality Audit & Review Center"
        subtitle="Clinical evaluation center: Doctors evaluate medicine pharmacies and pharmaceutical manufacturer batch efficacy. Ambulances and doctors are reviewed exclusively by patients."
      />
    </div>
  );
}
