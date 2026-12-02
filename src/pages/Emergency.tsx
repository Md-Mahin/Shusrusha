import { useMemo, useState } from "react";
import {
  Ambulance,
  Phone,
  BedDouble,
  Clock,
  Navigation,
  AlertTriangle,
  CheckCircle,
  Compass,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import EmergencyMap, {
  AMBULANCE_TIERS,
  DEMO_AMBULANCES,
  DEMO_HOSPITALS,
  SOS_LOCATION,
  calculatePositionAlongRoute,
  getAmbulanceTier,
  getGpsDistance,
  type AmbulanceTier,
  type HospitalInfo
} from "../components/EmergencyMap";
import EmergencyRadarAnimation from "../components/EmergencyRadarAnimation";
import PatientSortBar, { type PatientSortKey } from "../components/PatientSortBar";
import { useLanguage } from "../context/LanguageContext";

type HospitalPreference = "available" | "icu" | "ccu" | "recommended" | "affordable";

function parseFareAmount(estimatedFare: string): number {
  return Number(estimatedFare.replace(/[^0-9.]/g, "")) || 0;
}

export default function Emergency() {
  const { t } = useLanguage();
  const [requested, setRequested] = useState(false);
  const [focusedHospitalId, setFocusedHospitalId] = useState<string | null>(null);
  const [focusedAmbulanceId, setFocusedAmbulanceId] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locationMode, setLocationMode] = useState<"demo" | "gps">("demo");
  const [hospitalPrefs, setHospitalPrefs] = useState<HospitalPreference[]>([]);
  const [hospitalSort, setHospitalSort] = useState<PatientSortKey>("default");
  const [ambulanceFilter, setAmbulanceFilter] = useState<"all" | "available">("all");
  const [preferredTiers, setPreferredTiers] = useState<AmbulanceTier[]>([]);
  const [ambulanceSort, setAmbulanceSort] = useState<PatientSortKey>("default");

  const toggleHospitalPref = (pref: HospitalPreference) => {
    setHospitalPrefs((prev) =>
      prev.includes(pref) ? prev.filter((item) => item !== pref) : [...prev, pref]
    );
  };

  const toggleTierPreference = (tier: AmbulanceTier) => {
    setPreferredTiers((prev) =>
      prev.includes(tier) ? prev.filter((item) => item !== tier) : [...prev, tier]
    );
  };

  const hospitalPrefOptions: { id: HospitalPreference; label: string }[] = [
    { id: "available", label: t("Available", "উপলব্ধ") },
    { id: "icu", label: t("ICU", "আইসিইউ") },
    { id: "ccu", label: t("CCU", "সিসিইউ") },
    { id: "recommended", label: t("Recommended", "সুপারিশকৃত") },
    { id: "affordable", label: t("Affordable", "সাশ্রয়ী") },
  ];

  // Default sort: Available & nearest first; apply preferences when selected
  const displayedHospitals = useMemo(() => {
    const origin = userLocation ?? SOS_LOCATION;
    return DEMO_HOSPITALS.map((hospital) => ({
      hospital,
      distanceKm: getGpsDistance(origin, hospital.coordinates),
    }))
      .filter(({ hospital }) => {
        if (hospitalPrefs.includes("available") && hospital.status !== "Available") return false;
        if (hospitalPrefs.includes("icu") && hospital.icu <= 0) return false;
        if (hospitalPrefs.includes("ccu") && hospital.ccu <= 0) return false;
        if (hospitalPrefs.includes("recommended") && !hospital.recommended) return false;
        if (hospitalPrefs.includes("affordable") && !hospital.affordable) return false;
        return true;
      })
      .sort((a, b) => {
        if (hospitalSort === "distance") return a.distanceKm - b.distanceKm;
        if (hospitalSort === "price-asc") {
          return (a.hospital.emergencyFee ?? 9999) - (b.hospital.emergencyFee ?? 9999);
        }
        if (hospitalSort === "price-desc") {
          return (b.hospital.emergencyFee ?? 0) - (a.hospital.emergencyFee ?? 0);
        }
        if (hospitalSort === "rating") {
          return (b.hospital.rating ?? 0) - (a.hospital.rating ?? 0);
        }
        const aAvail = a.hospital.status === "Available" ? 0 : 1;
        const bAvail = b.hospital.status === "Available" ? 0 : 1;
        if (aAvail !== bAvail) return aAvail - bAvail;
        return a.distanceKm - b.distanceKm;
      });
  }, [hospitalPrefs, hospitalSort, userLocation]);

  const displayedAmbulances = useMemo(() => {
    const origin = userLocation ?? SOS_LOCATION;
    return DEMO_AMBULANCES.map((amb, idx) => {
      const anchorPos = calculatePositionAlongRoute(amb.waypoints, idx * 0.25);
      return {
        amb,
        tier: getAmbulanceTier(amb.type),
        distanceKm: getGpsDistance(origin, anchorPos),
      };
    })
      .filter(({ amb, tier }) => {
        if (ambulanceFilter === "available" && !amb.isAvailable) return false;
        if (preferredTiers.length > 0 && !preferredTiers.includes(tier)) return false;
        return true;
      })
      .sort((a, b) => {
        if (ambulanceSort === "distance") return a.distanceKm - b.distanceKm;
        if (ambulanceSort === "price-asc") {
          return parseFareAmount(a.amb.estimatedFare) - parseFareAmount(b.amb.estimatedFare);
        }
        if (ambulanceSort === "price-desc") {
          return parseFareAmount(b.amb.estimatedFare) - parseFareAmount(a.amb.estimatedFare);
        }
        if (ambulanceSort === "rating") {
          return (b.amb.rating ?? 0) - (a.amb.rating ?? 0);
        }
        if (a.amb.isAvailable !== b.amb.isAvailable) {
          return a.amb.isAvailable ? -1 : 1;
        }
        return a.distanceKm - b.distanceKm;
      });
  }, [ambulanceFilter, ambulanceSort, preferredTiers, userLocation]);

  const scrollToRadar = () => {
    const mapElement = document.getElementById("emergency-radar-section");
    if (mapElement) {
      mapElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLocateHospital = (hospitalId: string) => {
    setFocusedHospitalId(hospitalId);
    scrollToRadar();
  };

  const handleTrackAmbulance = (ambulanceId: string) => {
    setFocusedAmbulanceId(ambulanceId);
    scrollToRadar();
  };

  const totalIcuBeds = DEMO_HOSPITALS.reduce((acc, h) => acc + h.icu, 0);
  const totalCcuBeds = DEMO_HOSPITALS.reduce((acc, h) => acc + h.ccu, 0);

  return (
    <div className="space-y-4">
      {/* 0. Unified Emergency Radar, Title & SOS Ambulance Dispatch Card */}
      <EmergencyRadarAnimation
        headerSlot={
          <h1 className="text-lg sm:text-xl font-extrabold text-[#172D2A] leading-tight">
            {t("Emergency Assistance")}
          </h1>
        }
      >
        <div className="relative z-10 mt-2 pt-2 border-t border-[#FCD4D9]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="bg-red-100 text-red-600 p-1.5 rounded-lg shrink-0">
              <AlertTriangle size={16} aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-xs sm:text-sm font-bold text-red-900">
                {t("Need an Emergency Ambulance?", "জরুরি অ্যাম্বুলেন্স প্রয়োজন?")}
              </h2>
              <span className="text-[10px] bg-red-200 text-red-800 font-bold px-2 py-0.5 rounded-full">
                {t("24/7 Priority", "২৪/৭ অগ্রাধিকার")}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setRequested(true)}
            className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-semibold px-3.5 py-1.5 rounded-xl inline-flex items-center justify-center gap-1.5 transition shadow-md shadow-red-600/20 whitespace-nowrap cursor-pointer shrink-0"
          >
            <Ambulance size={15} className="animate-bounce" aria-hidden="true" />
            <span>{t("Request Immediate Dispatch", "তাৎক্ষণিক ডিসপ্যাচ অনুরোধ")}</span>
          </button>
        </div>
      </EmergencyRadarAnimation>

      {requested && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle size={20} />
            </div>
            <div>
              <p className="font-bold text-emerald-900 text-sm">
                {t("Demo SOS Request Broadcasted!", "জরুরি এসওএস অনুরোধ পাঠানো হয়েছে!")}
              </p>
              <p className="text-xs text-emerald-700">
                {t("Unit ALS-01 alerted. Fastest route calculated via Secretariat Rd Corridor (ETA: 4 mins).", "ইউনিট ALS-01 কে সতর্ক করা হয়েছে। দ্রুততম রুট নির্ধারিত হয়েছে (সময়: ৪ মিনিট)।")}
              </p>
            </div>
          </div>

          <button
            onClick={() => setRequested(false)}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline self-end sm:self-center"
          >
            {t("Dismiss Alert", "বাতিল করুন")}
          </button>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {[
          {
            label: t("Total ICU Beds", "মোট আইসিইউ শয্যা"),
            badge: t("Live", "লাইভ"),
            value: totalIcuBeds.toString().padStart(2, "0"),
            icon: BedDouble,
            labelClass: "text-[#087F68]",
            badgeClass: "bg-emerald-50 text-[#087F68]",
          },
          {
            label: t("Total CCU Beds", "মোট সিসিইউ শয্যা"),
            badge: t("Critical Care", "ক্রিটিক্যাল কেয়ার"),
            value: totalCcuBeds.toString().padStart(2, "0"),
            icon: BedDouble,
            labelClass: "text-purple-600",
            badgeClass: "bg-purple-50 text-purple-700",
          },
          {
            label: t("Fastest Transit ETA", "দ্রুততম পৌঁছানোর সময়"),
            badge: t("Clear Wave", "ফাঁকা রুট"),
            value: t("03 min", "০৩ মিনিট"),
            icon: Clock,
            labelClass: "text-orange-600",
            badgeClass: "bg-orange-50 text-orange-700",
          },
        ].map(({ label, badge, value, icon: Icon, labelClass, badgeClass }) => (
          <div
            key={label}
            className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 shadow-xs flex items-center justify-between gap-2.5 flex-nowrap"
          >
            <div className={`flex items-center gap-2 min-w-0 ${labelClass}`}>
              <Icon size={18} className="shrink-0" aria-hidden="true" />
              <span className="text-xs xl:text-sm font-semibold whitespace-nowrap truncate">{label}</span>
              <span className={`text-[10px] xl:text-[11px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${badgeClass}`}>
                {badge}
              </span>
            </div>
            <h3 className="text-xl xl:text-2xl font-extrabold text-[#172D2A] tabular-nums whitespace-nowrap shrink-0">
              {value}
            </h3>
          </div>
        ))}
      </div>

      {/* Side-by-Side Nearby Emergency Hospitals & Tracked Fleet in Same Container */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {/* Left Column: Nearby Emergency Hospitals */}
          <section className="space-y-3.5 min-w-0">
            <div className="flex flex-col gap-2.5 pb-3 border-b border-gray-100">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <h2 className="text-[15px] sm:text-base font-extrabold text-[#172D2A] truncate">
                    {t("Nearby Emergency Hospitals", "নিকটস্থ জরুরি হাসপাতালসমূহ")}
                  </h2>
                  <span className="text-xs bg-gray-100 text-gray-700 font-semibold px-2 py-0.5 rounded-md shrink-0">
                    {displayedHospitals.length}
                  </span>
                </div>

                {locationMode === "gps" && userLocation ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    GPS: {userLocation[0].toFixed(3)}, {userLocation[1].toFixed(3)}
                  </span>
                ) : (
                  <span className="text-[11px] text-gray-500 font-medium whitespace-nowrap shrink-0">
                    {t("Available & nearest first", "উপলব্ধ ও নিকটতম আগে")}
                  </span>
                )}
              </div>

              <div
                role="group"
                aria-label={t("Hospital preferences", "হাসপাতাল পছন্দসমূহ")}
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => setHospitalPrefs([])}
                  aria-pressed={hospitalPrefs.length === 0}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    hospitalPrefs.length === 0
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {t("Default", "ডিফল্ট")}
                </button>
                {hospitalPrefOptions.map((option) => {
                  const active = hospitalPrefs.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleHospitalPref(option.id)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-[#087F68] text-white shadow-xs"
                          : "bg-[#F5FAF8] text-[#087F68] border border-[#D5EADB] hover:bg-emerald-50"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <PatientSortBar
                value={hospitalSort}
                onChange={setHospitalSort}
                ariaLabel="Hospital sort options"
              />
            </div>

            {displayedHospitals.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center space-y-2">
                <p className="text-sm font-semibold text-gray-700">
                  {t("No hospitals match all selected preferences.", "নির্বাচিত সব পছন্দের সাথে কোনো হাসপাতাল পাওয়া যায়নি।")}
                </p>
                <button
                  type="button"
                  onClick={() => setHospitalPrefs([])}
                  className="px-3 py-1.5 rounded-lg bg-[#087F68] hover:bg-[#066553] text-white text-xs font-semibold transition cursor-pointer"
                >
                  {t("Reset Preferences", "পছন্দ রিসেট করুন")}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {displayedHospitals.map(({ hospital, distanceKm }: { hospital: HospitalInfo; distanceKm: number }) => {
                  const isAvailable = hospital.status === "Available";
                  const isFocused = focusedHospitalId === hospital.id;

                  return (
                    <div
                      key={hospital.id}
                      className={`border rounded-xl p-3.5 transition space-y-2.5 ${
                        isFocused
                          ? "border-[#087F68] bg-[#F5FAF8] ring-2 ring-[#087F68]/20"
                          : "border-[#EEF2F0] bg-white hover:border-[#087F68]/40 hover:bg-gray-50/40"
                      }`}
                    >
                      {/* Name & Status Row */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="font-bold text-gray-900 text-sm">{hospital.name}</h3>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isAvailable
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {isAvailable ? t("Available", "উপলব্ধ") : t("Limited / Full", "সীমিত / পূর্ণ")}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            hospital.trafficCondition === "Clear"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : hospital.trafficCondition === "Moderate"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-red-50 text-red-700 border border-red-200"
                          }`}
                        >
                          {hospital.trafficCondition === "Clear" && t("🟢 Clear", "🟢 ফাঁকা")}
                          {hospital.trafficCondition === "Moderate" && t("🟡 Moderate", "🟡 মাঝারি")}
                          {hospital.trafficCondition === "Congested" && t("🔴 Delay", "🔴 যানজট")}
                          {` · ${hospital.eta}`}
                        </span>
                      </div>

                      {/* Stacked Minimal Details Under Name */}
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                            <BedDouble size={12} aria-hidden="true" />
                            ICU: <b>{hospital.icu}</b>
                          </span>
                          <span className="text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-100 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                            <ShieldCheck size={12} aria-hidden="true" />
                            CCU: <b>{hospital.ccu}</b>
                          </span>
                          {hospital.recommended && (
                            <span className="text-[11px] font-semibold bg-emerald-50 text-[#087F68] border border-emerald-200 px-2 py-0.5 rounded-md">
                              ★ {t("Recommended", "সুপারিশকৃত")}
                            </span>
                          )}
                          {hospital.affordable && (
                            <span className="text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-md">
                              ৳ {t("Affordable", "সাশ্রয়ী")}
                            </span>
                          )}
                          {hospital.emergencyFee !== undefined && (
                            <span className="text-[11px] font-semibold bg-emerald-50 text-[#087F68] border border-emerald-200 px-2 py-0.5 rounded-md">
                              {t("ER Fee:", "ভর্তি ফি:")} ৳{hospital.emergencyFee.toLocaleString()}
                            </span>
                          )}
                          <span className="text-[11px] font-semibold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                            {distanceKm.toFixed(1)} km
                          </span>
                          {hospital.rating && (
                            <span className="text-[11px] font-bold text-amber-600 px-1">
                              ★ {hospital.rating}
                            </span>
                          )}
                        </div>
                        {hospital.testing && (
                          <p className="text-xs text-gray-500">
                            {t("Tests:", "টেস্ট:")} <span className="text-gray-700 font-medium">{hospital.testing}</span>
                          </p>
                        )}
                      </div>

                      {/* Compact Action Row */}
                      <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleLocateHospital(hospital.id)}
                          className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-[#087F68] rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition border border-emerald-200 cursor-pointer"
                          title={t("Focus on Leaflet Radar Map", "রাডার ম্যাপে দেখুন")}
                        >
                          <Compass size={13} aria-hidden="true" />
                          <span>{t("View on Radar", "রাডার")}</span>
                        </button>

                        <a
                          href={`tel:${hospital.phone.replace(/[^0-9+]/g, "")}`}
                          className="px-2.5 py-1.5 border border-[#E7EFEB] bg-white hover:bg-gray-50 rounded-lg text-xs font-semibold text-gray-700 inline-flex items-center gap-1 transition"
                          title={`${t("Call", "কল করুন")} ${hospital.name}`}
                        >
                          <Phone size={13} className="text-[#087F68]" aria-hidden="true" />
                          <span>{hospital.phone}</span>
                        </a>

                        <a
                          href={hospital.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto px-3 py-1.5 bg-[#087F68] hover:bg-[#066553] text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition shadow-xs"
                          title={t("Open Turn-by-Turn Navigation in Google Maps", "Google Maps-এ দিকনির্দেশনা খুলুন")}
                        >
                          <Navigation size={13} aria-hidden="true" />
                          <span>{t("Directions", "দিকনির্দেশনা")}</span>
                          <ExternalLink size={11} className="opacity-75" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right Column: Tracked Fleet: Ongoing Ambulances */}
          <section className="space-y-3.5 min-w-0 xl:pl-6 xl:border-l xl:border-gray-100 border-t border-gray-100 xl:border-t-0 pt-5 xl:pt-0">
            <div className="flex flex-col gap-2.5 pb-3 border-b border-gray-100">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Ambulance size={17} className="text-[#087F68] shrink-0" aria-hidden="true" />
                  <h2 className="text-[15px] sm:text-base font-extrabold text-[#172D2A] truncate">
                    {t("Tracked Fleet: Ongoing Ambulances", "ট্র্যাককৃত বহর: চলমান অ্যাম্বুলেন্স")}
                  </h2>
                  <span className="text-xs bg-gray-100 text-gray-700 font-semibold px-2 py-0.5 rounded-md shrink-0">
                    {displayedAmbulances.length}
                  </span>
                </div>
                <span className="text-[11px] text-gray-500 font-medium whitespace-nowrap shrink-0">
                  {t("Available & nearest first", "উপলব্ধ ও নিকটতম আগে")}
                </span>
              </div>

              <div
                role="group"
                aria-label={t("Ambulance type preferences", "অ্যাম্বুলেন্স ধরন পছন্দ")}
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setPreferredTiers([]);
                    setAmbulanceFilter("all");
                  }}
                  aria-pressed={preferredTiers.length === 0 && ambulanceFilter === "all"}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    preferredTiers.length === 0 && ambulanceFilter === "all"
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {t("Default", "ডিফল্ট")}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAmbulanceFilter((prev) => (prev === "available" ? "all" : "available"))
                  }
                  aria-pressed={ambulanceFilter === "available"}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    ambulanceFilter === "available"
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-[#F5FAF8] text-[#087F68] border border-[#D5EADB] hover:bg-emerald-50"
                  }`}
                >
                  {t("Available", "উপলব্ধ")}
                </button>
                {AMBULANCE_TIERS.map((tier) => {
                  const active = preferredTiers.includes(tier);
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => toggleTierPreference(tier)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-[#087F68] text-white shadow-xs"
                          : "bg-[#F5FAF8] text-[#087F68] border border-[#D5EADB] hover:bg-emerald-50"
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>

              <PatientSortBar
                value={ambulanceSort}
                onChange={setAmbulanceSort}
                ariaLabel="Ambulance sort options"
              />
            </div>

            {displayedAmbulances.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center space-y-2">
                <p className="text-sm font-semibold text-gray-700">
                  {t("No ambulances match the selected preferences.", "নির্বাচিত পছন্দের সাথে কোনো অ্যাম্বুলেন্স পাওয়া যায়নি।")}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPreferredTiers([]);
                    setAmbulanceFilter("all");
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#087F68] hover:bg-[#066553] text-white text-xs font-semibold transition cursor-pointer"
                >
                  {t("Reset Preferences", "পছন্দ রিসেট করুন")}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {displayedAmbulances.map(({ amb, tier, distanceKm }) => {
                  const isSelected = focusedAmbulanceId === amb.id;
                  return (
                    <div
                      key={amb.id}
                      className={`border rounded-xl p-3.5 transition space-y-2.5 ${
                        isSelected
                          ? "border-[#087F68] bg-[#F5FAF8] ring-2 ring-[#087F68]/20"
                          : "border-[#EEF2F0] bg-white hover:border-[#087F68]/40 hover:bg-gray-50/40"
                      }`}
                    >
                      {/* Name, Tier & Status Row */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="font-bold text-gray-900 text-sm">{amb.fullName}</h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {tier}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            amb.isAvailable
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {amb.isAvailable ? t("Available", "উপলব্ধ") : t("Dispatched", "প্রেরিত")}
                        </span>
                      </div>

                      {/* Stacked Minimal Details Under Name */}
                      <div className="space-y-1 text-xs text-gray-600">
                        <p className="text-gray-500 flex flex-wrap items-center gap-x-1.5">
                          <span>{amb.plateNumber}</span>
                          <span>·</span>
                          <span>
                            {t("Fare:", "ভাড়া:")} <span className="font-bold text-[#087F68]">{amb.estimatedFare}</span>
                          </span>
                          <span>·</span>
                          <span className="font-semibold text-gray-700">{distanceKm.toFixed(1)} km</span>
                          {amb.rating && (
                            <>
                              <span>·</span>
                              <span className="font-bold text-amber-600">★ {amb.rating}</span>
                            </>
                          )}
                        </p>
                        <p>
                          {t("Driver:", "চালক:")} <span className="font-semibold text-gray-800">{amb.driverName}</span>
                          <span className="text-gray-300 mx-1.5">·</span>
                          {t("Crew:", "মেডিকেল টিম:")} <span className="font-semibold text-[#087F68]">{amb.medicalOfficer}</span>
                        </p>
                      </div>

                      {/* Compact Action Row */}
                      <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleTrackAmbulance(amb.id)}
                          className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition cursor-pointer"
                        >
                          <Compass size={13} aria-hidden="true" />
                          <span>{t("Track", "ট্র্যাক")}</span>
                        </button>

                        <a
                          href={`tel:${amb.phone.replace(/[^0-9+]/g, "")}`}
                          className="px-3 py-1.5 bg-[#087F68] hover:bg-[#066553] text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-xs"
                        >
                          <Phone size={13} aria-hidden="true" />
                          <span>{t("Call", "কল")} {amb.phone}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Leaflet Map Section - Under Side-by-Side Lists */}
      <section id="emergency-radar-section" className="space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#087F68] inline-block"></span>
            <h2 className="text-xl font-extrabold text-[#172D2A]">
              {t("Dhaka Emergency Corridor Radar & Active Ambulances", "ঢাকা জরুরি করিডোর রাডার ও সক্রিয় অ্যাম্বুলেন্স")}
            </h2>
          </div>
        </div>

        {/* Embedded Leaflet Map Component */}
        <EmergencyMap
          focusedHospitalId={focusedHospitalId}
          focusedAmbulanceId={focusedAmbulanceId}
          ambulanceFilter={ambulanceFilter}
          onAmbulanceFilterChange={setAmbulanceFilter}
          hideFleetDrawer
          onSelectHospital={(hospital) => setFocusedHospitalId(hospital.id)}
          onSelectAmbulance={(amb) => setFocusedAmbulanceId(amb.id)}
          onLocationChange={(coords, mode) => {
            setUserLocation(coords);
            setLocationMode(mode);
          }}
        />
      </section>
    </div>
  );
}
