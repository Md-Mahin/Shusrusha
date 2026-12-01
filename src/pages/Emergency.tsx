import { useState } from "react";
import {
  Ambulance,
  MapPin,
  Phone,
  BedDouble,
  Clock,
  Navigation,
  AlertTriangle,
  CheckCircle,
  Compass,
  ExternalLink,
  ShieldCheck,
  Radio
} from "lucide-react";
import EmergencyMap, { DEMO_HOSPITALS, type HospitalInfo } from "../components/EmergencyMap";
import EmergencyRadarAnimation from "../components/EmergencyRadarAnimation";
import { useLanguage } from "../context/LanguageContext";

export default function Emergency() {
  const { t, isBn } = useLanguage();
  const [requested, setRequested] = useState(false);
  const [focusedHospitalId, setFocusedHospitalId] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locationMode, setLocationMode] = useState<"demo" | "gps">("demo");

  const handleLocateHospital = (hospitalId: string) => {
    setFocusedHospitalId(hospitalId);
    const mapElement = document.getElementById("emergency-radar-section");
    if (mapElement) {
      mapElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const totalIcuBeds = DEMO_HOSPITALS.reduce((acc, h) => acc + h.icu, 0);
  const totalCcuBeds = DEMO_HOSPITALS.reduce((acc, h) => acc + h.ccu, 0);

  return (
    <div className="space-y-7">
      {/* 0. Top Animated Emergency Radar Banner */}
      <EmergencyRadarAnimation />

      {/* Page Title & Subtitle */}
      <div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          <p className="text-sm font-semibold text-red-600 uppercase tracking-wider">
            {t("Emergency Triage & Response", "জরুরি ট্রায়াজ ও দ্রুত সাড়া")}
          </p>
        </div>
        <h1 className="text-3xl font-extrabold text-[#172D2A] mt-1">
          {t("Emergency Assistance")}
        </h1>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          {t("Real-time hospital bed availability, dynamic traffic transit corridors, and active ambulance telemetry in Dhaka.", "ঢাকার হাসপাতালের লাইভ শয্যা তথ্য, জরুরি ট্র্যাফিক করিডোর এবং সক্রিয় অ্যাম্বুলেন্স অবস্থান।")}
        </p>
      </div>

      {/* SOS Ambulance Request Banner */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs">
        <div className="flex gap-4">
          <div className="bg-red-100 text-red-600 p-3.5 rounded-2xl h-fit shrink-0 shadow-xs">
            <AlertTriangle size={26} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-red-900">
                {t("Need an Emergency Ambulance?", "জরুরি অ্যাম্বুলেন্স প্রয়োজন?")}
              </h2>
              <span className="text-[10px] bg-red-200 text-red-800 font-bold px-2 py-0.5 rounded-full">
                {t("24/7 Priority", "২৪/৭ অগ্রাধিকার")}
              </span>
            </div>
            <p className="text-sm text-red-700 mt-1 max-w-xl leading-relaxed">
              {t("Pressing request will simulate an urgent dispatch to the nearest available ALS/BLS fleet based on live traffic corridors.", "অনুরোধ বাটনে ক্লিক করলে নিকটস্থ সক্রিয় আইসিইউ অ্যাম্বুলেন্সে দ্রুত ডিসপ্যাচ পাঠানো হবে।")}
            </p>
          </div>
        </div>

        <button
          onClick={() => setRequested(true)}
          className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-semibold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition shadow-md shadow-red-600/20 whitespace-nowrap"
        >
          <Ambulance size={20} className="animate-bounce" />
          {t("Request Immediate Dispatch", "তাৎক্ষণিক ডিসপ্যাচ অনুরোধ")}
        </button>
      </div>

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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#087F68]">
              <BedDouble size={20} />
              <span className="text-sm font-semibold">{t("Total ICU Beds", "মোট আইসিইউ শয্যা")}</span>
            </div>
            <span className="text-xs bg-emerald-50 text-[#087F68] font-bold px-2 py-0.5 rounded-full">
              {t("Live", "লাইভ")}
            </span>
          </div>
          <h3 className="text-3xl font-extrabold text-[#172D2A] mt-3">
            {totalIcuBeds.toString().padStart(2, "0")}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{t("Available across 4 monitored hospitals", "৪টি পর্যবেক্ষিত হাসপাতালে উপলব্ধ")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-purple-600">
              <HeartPulseIcon />
              <span className="text-sm font-semibold">{t("Total CCU Beds", "মোট সিসিইউ শয্যা")}</span>
            </div>
            <span className="text-xs bg-purple-50 text-purple-700 font-bold px-2 py-0.5 rounded-full">
              {t("Critical Care", "ক্রিটিক্যাল কেয়ার")}
            </span>
          </div>
          <h3 className="text-3xl font-extrabold text-[#172D2A] mt-3">
            {totalCcuBeds.toString().padStart(2, "0")}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{t("Monitored in real-time grid", "রিয়েল-টাইম গ্রিডে পর্যবেক্ষিত")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-orange-600">
              <Clock size={20} />
              <span className="text-sm font-semibold">{t("Fastest Transit ETA", "দ্রুততম পৌঁছানোর সময়")}</span>
            </div>
            <span className="text-xs bg-orange-50 text-orange-700 font-bold px-2 py-0.5 rounded-full">
              {t("Clear Wave", "ফাঁকা রুট")}
            </span>
          </div>
          <h3 className="text-3xl font-extrabold text-[#172D2A] mt-3">{t("03 min", "০৩ মিনিট")}</h3>
          <p className="text-xs text-gray-500 mt-1">{t("To BSMMU Emergency via direct corridor", "সরাসরি করিডোর দিয়ে BSMMU জরুরি বিভাগে")}</p>
        </div>
      </div>

      {/* Nearby Emergency Hospitals Section */}
      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                {t("Nearby Emergency Hospitals", "নিকটস্থ জরুরি হাসপাতালসমূহ")}
              </h2>
              <span className="text-xs bg-gray-100 text-gray-700 font-semibold px-2 py-0.5 rounded-md">
                {DEMO_HOSPITALS.length} {t("Centers", "টি কেন্দ্র")}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {isBn ? (
                <>সরাসরি কল করতে <b>যোগাযোগ</b> বা লাইভ Google Maps নেভিগেশনের জন্য <b>দিকনির্দেশনা</b> নির্বাচন করুন।</>
              ) : (
                <>Select <b>Contact</b> to call immediately, or <b>Directions</b> to open real-time Google Maps navigation.</>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-gray-50 px-3.5 py-1.5 rounded-xl border border-gray-200">
            {locationMode === "gps" && userLocation ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-emerald-800 font-bold">
                  {t("Device GPS:", "ডিভাইস GPS:")} {userLocation[0].toFixed(4)}, {userLocation[1].toFixed(4)}
                </span>
              </>
            ) : (
              <>
                <MapPin size={15} className="text-[#087F68]" />
                <span>{t("Location Anchor: Central Dhaka (Shahbagh SOS Hub)", "অবস্থান কেন্দ্র: মধ্য ঢাকা (শাহবাগ SOS হাব)")}</span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {DEMO_HOSPITALS.map((hospital: HospitalInfo) => {
            const isAvailable = hospital.status === "Available";
            const isFocused = focusedHospitalId === hospital.id;

            return (
              <div
                key={hospital.id}
                className={`border rounded-2xl p-5 transition ${
                  isFocused
                    ? "border-[#087F68] bg-[#F5FAF8] ring-2 ring-[#087F68]/20 shadow-xs"
                    : "border-[#EEF2F0] hover:border-gray-300 hover:bg-gray-50/40"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Left Column: Hospital Info & Bed Statistics */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-extrabold text-gray-900 text-base">
                        {hospital.name}
                      </h3>

                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          isAvailable
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {isAvailable ? t("Available", "উপলব্ধ") : t("Limited / Full", "সীমিত / পূর্ণ")}
                      </span>

                      {/* Traffic Corridor Pill */}
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          hospital.trafficCondition === "Clear"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : hospital.trafficCondition === "Moderate"
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}
                      >
                        {hospital.trafficCondition === "Clear" && t("🟢 Clear Route", "🟢 ফাঁকা রুট")}
                        {hospital.trafficCondition === "Moderate" && t("🟡 Moderate Route", "🟡 মাঝারি যানজট")}
                        {hospital.trafficCondition === "Congested" && t("🔴 Traffic Delay", "🔴 যানজট বিলম্ব")}
                        {` · ${t("ETA:", "সময়:")} ` + hospital.eta}
                      </span>
                    </div>

                    {/* Single-Line Location, Distance & Hotline */}
                    <div className="text-xs text-gray-500 flex items-center gap-2 whitespace-nowrap overflow-hidden">
                      <MapPin size={13} className="text-[#087F68] shrink-0" />
                      <span className="truncate">{hospital.address}</span>
                      <span className="text-gray-300 shrink-0">•</span>
                      <span className="font-semibold text-gray-700 shrink-0">{hospital.distance} {t("from you", "দূরে")}</span>
                      <span className="text-gray-300 shrink-0">•</span>
                      <span className="text-gray-600 font-medium shrink-0">{t("Hotline:", "হটলাইন:")} {hospital.phone}</span>
                    </div>

                    {/* Bed Capacity Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1 rounded-lg flex items-center gap-1">
                        <BedDouble size={13} />
                        ICU: <b>{hospital.icu} {t("beds", "টি শয্যা")}</b>
                      </span>

                      <span className="text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100 px-2.5 py-1 rounded-lg flex items-center gap-1">
                        <ShieldCheck size={13} />
                        CCU: <b>{hospital.ccu} {t("beds", "টি শয্যা")}</b>
                      </span>

                      <span className="text-xs font-semibold bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg flex items-center gap-1">
                        <Radio size={13} className="text-[#087F68]" />
                        {t("DGDA Grid Verified", "DGDA গ্রিড যাচাইকৃত")}
                      </span>

                      {hospital.recommended && (
                        <span className="text-xs font-semibold bg-emerald-50 text-[#087F68] border border-emerald-200 px-2.5 py-1 rounded-lg">
                          ★ {t("Recommended", "সুপারিশকৃত")}
                        </span>
                      )}

                      {hospital.affordable && (
                        <span className="text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-lg">
                          ৳ {t("Affordable", "সাশ্রয়ী")}
                        </span>
                      )}

                      {hospital.testing && (
                        <span className="text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-lg">
                          {t("Tests:", "টেস্ট:")} {hospital.testing}
                        </span>
                      )}

                      {hospital.rating && (
                        <span className="text-xs font-bold text-amber-600 px-1.5 py-1">
                          ★ {hospital.rating}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right Column: 3 Action Buttons Stacked Vertically on the Rightmost */}
                  <div className="flex flex-col gap-2 shrink-0 w-full sm:w-60 ml-auto">
                    {/* Locate on Map button */}
                    <button
                      onClick={() => handleLocateHospital(hospital.id)}
                      className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-[#087F68] rounded-xl text-xs font-bold transition border border-emerald-200 cursor-pointer whitespace-nowrap"
                      title={t("Focus on Leaflet Radar Map", "রাডার ম্যাপে দেখুন")}
                    >
                      <Compass size={14} />
                      <span>{t("View on Radar", "রাডারে দেখুন")}</span>
                    </button>

                    {/* Contact Button (Phone link) */}
                    <a
                      href={`tel:${hospital.phone.replace(/[^0-9+]/g, "")}`}
                      className="w-full flex items-center justify-center gap-1.5 px-3 py-2 border border-[#E7EFEB] bg-white hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 transition shadow-2xs whitespace-nowrap"
                      title={`${t("Call", "কল করুন")} ${hospital.name}`}
                    >
                      <Phone size={14} className="text-[#087F68]" />
                      <span>{t("Contact", "যোগাযোগ")}</span>
                      <span className="text-gray-400 font-normal">({hospital.phone})</span>
                    </a>

                    {/* Directions Button (Google Maps link) */}
                    <a
                      href={hospital.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-[#087F68] hover:bg-[#066553] text-white rounded-xl text-xs font-bold transition shadow-xs whitespace-nowrap"
                      title={t("Open Turn-by-Turn Navigation in Google Maps", "Google Maps-এ দিকনির্দেশনা খুলুন")}
                    >
                      <Navigation size={14} />
                      <span>{t("Directions", "দিকনির্দেশনা")}</span>
                      <ExternalLink size={12} className="opacity-75" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leaflet Map Section - Under Nearby Emergency Hospitals */}
      <section id="emergency-radar-section" className="space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#087F68] inline-block"></span>
            <h2 className="text-xl font-extrabold text-[#172D2A]">
              {t("Dhaka Emergency Corridor Radar & Active Ambulances", "ঢাকা জরুরি করিডোর রাডার ও সক্রিয় অ্যাম্বুলেন্স")}
            </h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {t("Interactive Leaflet transit view showing monitored hospital locations, traffic congestion tiers, and ongoing animated ambulances with specs and instant call lines.", "পর্যবেক্ষিত হাসপাতালের অবস্থান, যানজটের স্তর এবং সক্রিয় অ্যাম্বুলেন্স ও সরাসরি কল সুবিধাসহ ইন্টারেক্টিভ রাডার ম্যাপ।")}
          </p>
        </div>

        {/* Embedded Leaflet Map Component */}
        <EmergencyMap
          focusedHospitalId={focusedHospitalId}
          onSelectHospital={(hospital) => setFocusedHospitalId(hospital.id)}
          onLocationChange={(coords, mode) => {
            setUserLocation(coords);
            setLocationMode(mode);
          }}
        />
      </section>
    </div>
  );
}

function HeartPulseIcon() {
  return <BedDouble size={20} />;
}
