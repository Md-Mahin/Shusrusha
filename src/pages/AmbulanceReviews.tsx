import ReviewSystem from "../components/ReviewSystem";
import AmbulancePatientReviewsAnimation from "../components/AmbulancePatientReviewsAnimation";
import { Star, ShieldCheck, Clock, Gauge } from "lucide-react";

export default function AmbulanceReviews() {
  return (
    <div className="space-y-6">
      {/* 0. Top Animated Ambulance Verified Reviews & Trust Banner */}
      <AmbulancePatientReviewsAnimation />

      {/* Ambulance Performance Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>Overall Service Rating</span>
            <Star size={16} className="text-amber-400 fill-amber-400" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">4.9 / 5.0</div>
          <p className="text-[11px] text-[#087F68] font-bold">Based on 92 verified patient dispatches</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>Average Emergency ETA</span>
            <Clock size={16} className="text-blue-500" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">7.8 Mins</div>
          <p className="text-[11px] text-blue-600 font-bold">Dhanmondi / DMCH corridor</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>Oxygen & Life Support</span>
            <Gauge size={16} className="text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">100% Pass</div>
          <p className="text-[11px] text-emerald-600 font-bold">Flowmeters & ventilator certified</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>Metered Fare Trust</span>
            <ShieldCheck size={16} className="text-purple-500" />
          </div>
          <div className="text-2xl font-black text-[#172D2A]">Zero Surge</div>
          <p className="text-[11px] text-purple-600 font-bold">Strict government gazetted rates</p>
        </div>
      </div>

      {/* Incoming Patient Feedback Feed (Read-Only for Ambulances) */}
      <ReviewSystem
        currentRole="Ambulance"
        lockedCategory="ambulance"
        allowWriteReview={false}
        title="Patient Emergency Feedback & Ratings"
        subtitle="Transparent ratings submitted exclusively by patients and emergency callers. Ambulance services are service providers and cannot submit reviews."
      />
    </div>
  );
}
