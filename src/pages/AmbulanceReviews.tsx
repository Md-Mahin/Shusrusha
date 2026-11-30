import ReviewSystem from "../components/ReviewSystem";

export default function AmbulanceReviews() {
  return (
    <div className="space-y-6">
      <ReviewSystem
        currentRole="Patient"
        lockedCategory="ambulance"
        title="Ambulance Service Emergency Reviews"
        subtitle="Transparent patient & caregiver ratings on emergency response speed, oxygen availability, paramedic competence, and fair metered fares."
      />
    </div>
  );
}
