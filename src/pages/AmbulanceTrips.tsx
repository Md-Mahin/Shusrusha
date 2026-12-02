import { useState } from "react";
import AmbulanceTripsAnimation from "../components/AmbulanceTripsAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  Navigation,
  MapPin,
  Search
} from "lucide-react";

interface TripRecord {
  id: string;
  time: string;
  patientName: string;
  pickup: string;
  destination: string;
  distance: string;
  fare: string;
  status: "Completed" | "Dispatched" | "Cancelled";
  category: "ICU Ambulance" | "Cardiac ALS" | "Basic Non-AC";
  equipmentUsed: string[];
}

const TRIPS: TripRecord[] = [
  {
    id: "TRIP-884",
    time: "Today, 10:30 AM",
    patientName: "Abdul Karim (56y)",
    pickup: "Road 27, Dhanmondi",
    destination: "Dhaka Medical College Hospital (Cardiac CCU)",
    distance: "3.2 km",
    fare: "৳ 1,800",
    status: "Dispatched",
    category: "ICU Ambulance",
    equipmentUsed: ["High-flow O2", "Cardiac Monitor"]
  },
  {
    id: "TRIP-883",
    time: "Today, 07:15 AM",
    patientName: "Farhana Yasmin (34y)",
    pickup: "Green Road, Farmgate",
    destination: "Square Hospital Emergency",
    distance: "2.1 km",
    fare: "৳ 1,500",
    status: "Completed",
    category: "ICU Ambulance",
    equipmentUsed: ["Oxygen Inhalation", "Wheeled Stretcher"]
  },
  {
    id: "TRIP-882",
    time: "Yesterday, 11:45 PM",
    patientName: "Rashidul Hasan (62y)",
    pickup: "Mirpur 10 Circle",
    destination: "National Institute of Cardiovascular Diseases (NICVD)",
    distance: "5.4 km",
    fare: "৳ 2,200",
    status: "Completed",
    category: "Cardiac ALS",
    equipmentUsed: ["Defibrillator standby", "IV line secure"]
  },
  {
    id: "TRIP-881",
    time: "Yesterday, 04:20 PM",
    patientName: "Tahmina Begum (48y)",
    pickup: "Shyamoli Ring Road",
    destination: "Suhrawardy Medical College Hospital",
    distance: "1.8 km",
    fare: "৳ 1,200",
    status: "Completed",
    category: "Basic Non-AC",
    equipmentUsed: ["First Aid Dressing", "Wheelchair"]
  }
];

export default function AmbulanceTrips() {
  const { t } = useLanguage();
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = TRIPS.filter((t) => {
    const matchStatus = filterStatus === "All" || t.status === filterStatus;
    const matchSearch =
      t.patientName.toLowerCase().includes(search.toLowerCase()) ||
      t.pickup.toLowerCase().includes(search.toLowerCase()) ||
      t.destination.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-4">
      {/* Top Animated GPS Banner with Merged Filter, Search & Daily Count */}
      <AmbulanceTripsAnimation>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            {["All", "Dispatched", "Completed"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
                  filterStatus === st
                    ? "bg-rose-600 text-white shadow-xs"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-[#BFDBFE]"
                }`}
              >
                {st === "All" ? t("All", "সব") : st === "Dispatched" ? t("Dispatched", "প্রেরিত") : t("Completed", "সম্পন্ন")}
              </button>
            ))}
            <span className="px-2.5 py-1 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-[11px]">
              {t("4 Recorded Today", "আজ ৪টি নথিভুক্ত")}
            </span>
          </div>

          <div className="relative flex-1 md:max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search pickup, hospital, patient...", "পিকআপ, হাসপাতাল বা রোগী খুঁজুন...")}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-[#BFDBFE] text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-rose-500"
            />
          </div>
        </div>
      </AmbulanceTripsAnimation>

      {/* Trips Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((trip) => (
          <div
            key={trip.id}
            className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs space-y-2.5 hover:border-rose-300 transition"
          >
            <div className="flex items-start justify-between gap-2 border-b border-gray-100 pb-2.5">
              <div>
                <span className="text-[10px] font-bold text-gray-400">{trip.id} • {trip.time}</span>
                <h4 className="font-extrabold text-sm sm:text-base text-[#172D2A]">{trip.patientName}</h4>
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    trip.status === "Dispatched"
                      ? "bg-rose-100 text-rose-700 animate-pulse"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {trip.status === "Dispatched" ? t("Dispatched", "প্রেরিত") : t("Completed", "সম্পন্ন")}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-gray-100 text-gray-800">
                  {trip.fare}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-blue-500 shrink-0 mt-0.5" />
                <span className="text-gray-700"><b>{t("Pickup:", "পিকআপ:")}</b> {trip.pickup}</span>
              </div>
              <div className="flex items-start gap-2">
                <Navigation size={14} className="text-rose-500 shrink-0 mt-0.5" />
                <span className="text-gray-700"><b>{t("Hospital:", "হাসপাতাল:")}</b> {trip.destination}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-1">
                {trip.equipmentUsed.map((eq, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-medium text-gray-600">
                    ✓ {eq}
                  </span>
                ))}
              </div>
              <span className="font-bold text-gray-700">{trip.distance}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
