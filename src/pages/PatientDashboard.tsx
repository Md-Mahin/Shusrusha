
import {
  MapPin,
  Ambulance,
  Pill,
  FileText,
  ArrowUpRight,
  Clock,
  HeartPulse,
  Activity,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import HospitalTransitAnimation from "../components/HospitalTransitAnimation";
import { useLanguage } from "../context/LanguageContext";

const hospitals = [
  {
    name: "Dhaka Medical College Hospital",
    distance: "2.4 km away",
    status: "Emergency available",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  {
    name: "Square Hospital",
    distance: "4.1 km away",
    status: "Limited availability",
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  {
    name: "Popular Medical College Hospital",
    distance: "5.2 km away",
    status: "Check availability",
    color: "text-blue-600",
    bg: "bg-blue-50"
  }
];

export default function PatientDashboard() {
  const { t } = useLanguage();
  return (
    <div className="space-y-8">

      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">{t("Sunday, November 29, 2026")}</p>
          <h2 className="text-3xl font-bold text-[#172D2A] mt-1">
            {t("Welcome!")}
          </h2>
          <p className="text-gray-500 mt-2">
            {t("Your healthcare, all in one place.")}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white border border-[#E7EFEB] px-4 py-3 rounded-xl">
          <MapPin size={17} className="text-[#087F68]" />
          {t("Dhaka, Bangladesh")}
        </div>
      </section>

      {/* Medical Stretcher Transit Animation */}
      <HospitalTransitAnimation />

      <section className="bg-[#087F68] rounded-3xl p-7 md:p-9 text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-sm text-green-100 mb-4">
              <HeartPulse size={18} />
              {t("SHUSRUSHA EMERGENCY SUPPORT")}
            </div>

            <h3 className="text-2xl md:text-3xl font-bold leading-tight">
              {t("Need medical help?")}
              <br />
              {t("We're here for you.")}
            </h3>

            <p className="text-green-100 text-sm mt-3 leading-relaxed">
              {t("Find nearby emergency facilities, check hospital availability, and access emergency assistance.")}
            </p>
          </div>

          <div className="relative shrink-0 self-start">
            {/* Ambient glowing dragon's-breath halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-2xl overflow-hidden blur-md opacity-90 flex items-center justify-center"
            >
              <div className="w-[260%] aspect-square shrink-0 dragon-breath-rotor" />
            </div>

            {/* Crisp revolving fire border around the red CTA */}
            <div className="relative p-[3px] rounded-2xl overflow-hidden bg-red-950/60 shadow-[0_0_24px_rgba(239,68,68,0.55)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="w-[260%] aspect-square shrink-0 dragon-breath-rotor" />
              </div>

              <Link
                to="/patient/emergency"
                className="relative z-10 inline-flex items-center gap-2.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-base md:text-lg px-6 py-3.5 rounded-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {t("Get Emergency Help")}
                <ArrowUpRight size={20} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute -right-10 -bottom-24 w-72 h-72 rounded-full border-[35px] border-white/10" />
        <div className="absolute right-20 -top-20 w-48 h-48 rounded-full bg-white/5" />
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-green-50 rounded-xl text-[#087F68]">
              <FileText size={22} />
            </div>
            <span className="text-xs text-gray-400">{t("MY RECORDS")}</span>
          </div>
          <h3 className="text-3xl font-bold mt-5 text-[#172D2A]">08</h3>
          <p className="text-sm text-gray-500 mt-1">{t("Medical reports stored")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Pill size={22} />
            </div>
            <span className="text-xs text-gray-400">{t("MEDICINES")}</span>
          </div>
          <h3 className="text-3xl font-bold mt-5 text-[#172D2A]">03</h3>
          <p className="text-sm text-gray-500 mt-1">{t("Active medications")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-orange-50 rounded-xl text-orange-600">
              <Activity size={22} />
            </div>
            <span className="text-xs text-gray-400">{t("HEALTH STATUS")}</span>
          </div>
          <h3 className="text-2xl font-bold mt-5 text-[#172D2A]">{t("Good")}</h3>
          <p className="text-sm text-gray-500 mt-1">{t("Based on demo information")}</p>
        </div>

      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 bg-white border border-[#E7EFEB] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-[#172D2A]">
                {t("Nearby Hospitals")}
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                {t("Example facilities for the prototype")}
              </p>
            </div>
            <button className="text-sm text-[#087F68] font-semibold">
              {t("View all")}
            </button>
          </div>

          <div className="space-y-4">
            {hospitals.map((hospital) => (
              <div
                key={hospital.name}
                className="flex items-center justify-between gap-3 border border-[#EEF2F0] rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-[#E5F5EF] text-[#087F68] rounded-xl">
                    <Ambulance size={21} />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">
                      {t(hospital.name)}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      {t(hospital.distance)}
                    </p>
                    <span className={`inline-block text-xs mt-2 px-2 py-1 rounded-md ${hospital.bg} ${hospital.color}`}>
                      {t(hospital.status)}
                    </span>
                  </div>
                </div>

                <ChevronRight size={19} className="text-gray-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-6">
          <h3 className="text-lg font-bold text-[#172D2A]">
            {t("Quick Actions")}
          </h3>
          <p className="text-sm text-gray-400 mt-1 mb-5">
            {t("What would you like to do?")}
          </p>

          <div className="space-y-3">
            <Link
              to="/patient/emergency"
              className="flex items-center gap-3 p-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition"
            >
              <Ambulance size={20} />
              <span className="text-sm font-semibold">{t("Emergency Help")}</span>
              <ArrowUpRight size={16} className="ml-auto" />
            </Link>

            <Link
              to="/patient/pharmacies"
              className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
            >
              <Pill size={20} />
              <span className="text-sm font-semibold">{t("Find Medicines")}</span>
              <ArrowUpRight size={16} className="ml-auto" />
            </Link>

            <Link
              to="/patient/medical-records"
              className="flex items-center gap-3 p-3 rounded-xl bg-green-50 text-[#087F68] hover:bg-green-100 transition"
            >
              <FileText size={20} />
              <span className="text-sm font-semibold">{t("My Medical Records")}</span>
              <ArrowUpRight size={16} className="ml-auto" />
            </Link>
          </div>

          <Link
            to="/patient/reminders"
            className="block mt-6 p-4 rounded-xl bg-[#F5FAF8] border border-[#E7EFEB] hover:border-[#087F68]/50 transition group cursor-pointer"
          >
            <div className="flex items-center justify-between text-[#087F68]">
              <div className="flex items-center gap-2">
                <Clock size={17} />
                <span className="text-sm font-bold">{t("Health Reminders")}</span>
              </div>
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              {t("Next: Napa Extend at 2:00 PM · Dr. Appt Dec 5 · Vaccine Dec 18.")}
            </p>
            <span className="inline-block mt-2 text-[11px] font-bold text-[#087F68] group-hover:underline">
              {t("View All Reminders")} &rarr;
            </span>
          </Link>
        </div>

      </section>
    </div>
  );
}
