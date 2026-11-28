
import { useState } from "react";
import {
  Ambulance,
  MapPin,
  Phone,
  BedDouble,
  Clock,
  Navigation,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

const hospitals = [
  {
    name: "Dhaka Medical College Hospital",
    address: "Secretariat Road, Dhaka",
    distance: "2.4 km",
    icu: 5,
    ccu: 3,
    status: "Available"
  },
  {
    name: "Square Hospital",
    address: "West Panthapath, Dhaka",
    distance: "4.1 km",
    icu: 2,
    ccu: 1,
    status: "Limited"
  },
  {
    name: "Evercare Hospital",
    address: "Bashundhara R/A, Dhaka",
    distance: "7.8 km",
    icu: 0,
    ccu: 2,
    status: "Limited"
  }
];

export default function Emergency() {
  const [requested, setRequested] = useState(false);

  return (
    <div className="space-y-7">

      <div>
        <p className="text-sm text-gray-500">Emergency Response</p>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">
          Emergency Assistance
        </h1>
        <p className="text-gray-500 mt-2">
          Find emergency care and explore nearby hospital facilities.
        </p>
      </div>

      <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex gap-4">
          <div className="bg-red-100 text-red-600 p-3 rounded-xl h-fit">
            <AlertTriangle size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-red-800">
              Need an ambulance?
            </h2>
            <p className="text-sm text-red-700 mt-1 max-w-lg">
              This prototype button demonstrates an emergency request.
              It does not contact an ambulance service.
            </p>
          </div>
        </div>

        <button
          onClick={() => setRequested(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition"
        >
          <Ambulance size={20} />
          Request Ambulance
        </button>
      </div>

      {requested && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle className="text-green-600" />
          <div>
            <p className="font-semibold text-green-800">
              Demo request recorded!
            </p>
            <p className="text-sm text-green-700">
              No real ambulance has been contacted.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center gap-3 text-[#087F68]">
            <BedDouble size={21} />
            <span className="text-sm font-medium">ICU Facilities</span>
          </div>
          <h3 className="text-3xl font-bold mt-4">07</h3>
          <p className="text-xs text-gray-400 mt-1">Sample available beds</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center gap-3 text-blue-600">
            <HeartPulseIcon />
            <span className="text-sm font-medium">CCU Facilities</span>
          </div>
          <h3 className="text-3xl font-bold mt-4">06</h3>
          <p className="text-xs text-gray-400 mt-1">Sample available beds</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center gap-3 text-orange-600">
            <Clock size={21} />
            <span className="text-sm font-medium">Response Time</span>
          </div>
          <h3 className="text-3xl font-bold mt-4">--</h3>
          <p className="text-xs text-gray-400 mt-1">Live data not connected</p>
        </div>
      </div>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#172D2A]">
              Nearby Emergency Hospitals
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Example hospital data for demonstration
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={17} className="text-[#087F68]" />
            Dhaka, Bangladesh
          </div>
        </div>

        <div className="space-y-4">
          {hospitals.map((hospital) => (
            <div
              key={hospital.name}
              className="border border-[#EEF2F0] rounded-xl p-5"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-gray-800">
                    {hospital.name}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1 flex items-center gap-1">
                    <MapPin size={14} />
                    {hospital.address} · {hospital.distance}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-4">
                    <span className="text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-lg">
                      ICU: {hospital.icu} beds
                    </span>

                    <span className="text-xs bg-purple-50 text-purple-700 px-3 py-2 rounded-lg">
                      CCU: {hospital.ccu} beds
                    </span>

                    <span className="text-xs bg-green-50 text-green-700 px-3 py-2 rounded-lg">
                      {hospital.status}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2.5 border border-[#E7EFEB] rounded-xl text-sm text-gray-600">
                    <Phone size={16} />
                    Contact
                  </button>

                  <button className="flex items-center gap-2 px-4 py-2.5 bg-[#087F68] text-white rounded-xl text-sm">
                    <Navigation size={16} />
                    Directions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

function HeartPulseIcon() {
  return <BedDouble size={21} />;
}
