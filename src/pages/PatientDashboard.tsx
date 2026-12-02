
import {
  Ambulance,
  Pill,
  FileText,
  ArrowUpRight,
  Clock,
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
    <div className="space-y-4">

      {/* Top Split Row: Half-width Transit Animation (Left) + Medical Help Card (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
        <HospitalTransitAnimation className="h-24 sm:h-28 lg:h-full lg:min-h-[120px]" />

        <div className="bg-[#087F68] rounded-3xl p-5 md:px-6 md:py-5 text-white relative overflow-hidden flex flex-col justify-center">
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-[15px] xl:text-base font-bold leading-snug whitespace-nowrap text-white">
                {t("Need medical help?")}
              </h3>
              <p className="text-xs font-medium text-gray-300 mt-0.5">
                {t("We're here for you.")}
              </p>
            </div>

            <div className="relative shrink-0 self-start sm:self-auto">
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
                  className="relative z-10 inline-flex items-center gap-2.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-base md:text-lg px-5 py-3 rounded-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {t("Get Emergency Help")}
                  <ArrowUpRight size={20} strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute -right-10 -bottom-24 w-72 h-72 rounded-full border-[35px] border-white/10" />
          <div className="absolute right-20 -top-20 w-48 h-48 rounded-full bg-white/5" />
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {[
          {
            label: "MY RECORDS",
            value: "08",
            icon: FileText,
            iconClass: "bg-green-50 text-[#087F68]",
            valueClass: "text-2xl sm:text-3xl font-extrabold text-[#172D2A]",
          },
          {
            label: "MEDICINES",
            value: "03",
            icon: Pill,
            iconClass: "bg-blue-50 text-blue-600",
            valueClass: "text-2xl sm:text-3xl font-extrabold text-[#172D2A]",
          },
          {
            label: "HEALTH STATUS",
            value: t("Good"),
            icon: Activity,
            iconClass: "bg-orange-50 text-orange-600",
            valueClass: "text-lg sm:text-xl font-bold text-[#087F68] bg-emerald-50 px-3 py-1 rounded-xl",
          },
        ].map(({ label, value, icon: Icon, iconClass, valueClass }) => (
          <div
            key={label}
            className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-2xs"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className={`p-2 rounded-xl shrink-0 ${iconClass}`}>
                <Icon size={20} />
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-wider text-gray-500 whitespace-nowrap truncate">
                {t(label)}
              </span>
            </div>
            <h3 className={`${valueClass} tabular-nums whitespace-nowrap shrink-0`}>
              {value}
            </h3>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        <div className="lg:col-span-2 bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <h3 className="text-lg font-bold text-[#172D2A]">
                {t("Nearby Hospitals")}
              </h3>
            </div>
            <button className="text-sm text-[#087F68] font-semibold">
              {t("View all")}
            </button>
          </div>

          <div className="space-y-2.5">
            {hospitals.map((hospital) => (
              <div
                key={hospital.name}
                className="flex items-center justify-between gap-3 border border-[#EEF2F0] rounded-xl p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#E5F5EF] text-[#087F68] rounded-xl">
                    <Ambulance size={20} />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">
                      {t(hospital.name)}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {t(hospital.distance)}
                    </p>
                    <span className={`inline-block text-xs mt-1.5 px-2 py-0.5 rounded-md ${hospital.bg} ${hospital.color}`}>
                      {t(hospital.status)}
                    </span>
                  </div>
                </div>

                <ChevronRight size={19} className="text-gray-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5">
          <h3 className="text-lg font-bold text-[#172D2A]">
            {t("Quick Actions")}
          </h3>
          <p className="text-sm text-gray-400 mt-0.5 mb-3.5">
            {t("What would you like to do?")}
          </p>

          <div className="space-y-2">
            <Link
              to="/patient/emergency"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition"
            >
              <Ambulance size={19} />
              <span className="text-sm font-semibold">{t("Emergency Help")}</span>
              <ArrowUpRight size={16} className="ml-auto" />
            </Link>

            <Link
              to="/patient/pharmacies"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
            >
              <Pill size={19} />
              <span className="text-sm font-semibold">{t("Find Medicines")}</span>
              <ArrowUpRight size={16} className="ml-auto" />
            </Link>

            <Link
              to="/patient/medical-records"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-green-50 text-[#087F68] hover:bg-green-100 transition"
            >
              <FileText size={19} />
              <span className="text-sm font-semibold">{t("My Medical Records")}</span>
              <ArrowUpRight size={16} className="ml-auto" />
            </Link>
          </div>

          <Link
            to="/patient/reminders"
            className="block mt-4 p-3 rounded-xl bg-[#F5FAF8] border border-[#E7EFEB] hover:border-[#087F68]/50 transition group cursor-pointer"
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
