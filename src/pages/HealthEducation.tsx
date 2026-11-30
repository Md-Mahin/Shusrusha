import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import FirstAidMinimap from "../components/FirstAidMinimap";
import {
  HeartPulse,
  Activity,
  Flame,
  ShieldAlert,
  Pill,
  Brain,
  AlertTriangle,
  Search,
  GraduationCap,
  Sparkles,
  PhoneCall,
  ChevronDown,
  ChevronUp,
  Thermometer,
  Wind,
  ShieldCheck,
  Utensils,
  Droplets,
  BookOpen,
  ArrowRight
} from "lucide-react";

type TopicCategory =
  | "all"
  | "emergency"
  | "vitals"
  | "diseases"
  | "medication"
  | "lifestyle"
  | "mental"
  | "prevention";

export default function HealthEducation() {
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>("cpr-guide");
  const [cprActive, setCprActive] = useState(false);

  const toggleSection = (id: string) => {
    setExpandedSection((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* ======================================================== */}
      {/* 1. HERO HEADER                                           */}
      {/* ======================================================== */}
      <section className="bg-gradient-to-br from-[#087F68] to-[#055B4B] rounded-3xl p-6 sm:p-9 text-white relative overflow-hidden shadow-sm">
        {/* Decorative background shapes */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute right-36 -top-12 w-48 h-48 rounded-full bg-[#dff5ee]/10 pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-emerald-100">
            <GraduationCap size={15} />
            <span>Essential Medical Knowledge for Non-Doctors</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Life-Saving Health Education & Emergency First Aid
          </h1>

          <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed">
            Every individual, regardless of profession, should possess basic medical knowledge. Such information is essential for preventing avoidable emergencies, making informed health decisions, and providing initial support when professional help is not immediately available.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#first-aid-section"
              className="px-4 py-2.5 rounded-xl bg-white text-[#087F68] font-bold text-xs hover:bg-[#dff5ee] transition shadow-xs flex items-center gap-1.5"
            >
              <HeartPulse size={15} />
              Quick First Aid Simulator
            </a>
            <Link
              to="/patient/emergency"
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white font-bold text-xs transition border border-white/25 flex items-center gap-1.5"
            >
              <PhoneCall size={14} />
              Emergency Assistance & Radar
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. SEARCH & TOPIC FILTER TABS                            */}
      {/* ======================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search symptoms, CPR, vital ranges, medications..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E7EFEB] text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#087F68] focus:ring-1 focus:ring-[#087F68] transition"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full text-xs font-semibold">
          {[
            { id: "all", label: "All 7 Topics" },
            { id: "emergency", label: "🚨 First Aid & CPR" },
            { id: "vitals", label: "💓 Vital Signs" },
            { id: "diseases", label: "⚠️ Disease Signs" },
            { id: "medication", label: "💊 Medicine Safety" },
            { id: "lifestyle", label: "🥗 Nutrition & Sleep" },
            { id: "mental", label: "🧠 Mental Health" },
            { id: "prevention", label: "🛡️ Preventive Care" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as TopicCategory)}
              className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap cursor-pointer ${
                selectedCategory === tab.id
                  ? "bg-[#087F68] text-white shadow-xs"
                  : "bg-white border border-[#E7EFEB] text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2.5. ANIMATED FIRST AID MINIMAP                         */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "emergency") && (
        <FirstAidMinimap />
      )}

      {/* ======================================================== */}
      {/* 3. INTERACTIVE HERO: CPR METRONOME & AED SIMULATOR        */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "emergency") && (
        <section id="first-aid-section" className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <HeartPulse size={22} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">High-Priority Skill</span>
                <h2 className="text-xl font-extrabold text-[#172D2A]">
                  CPR (Cardiopulmonary Resuscitation) & AED Guide
                </h2>
              </div>
            </div>

            {/* Metronome Trigger Button */}
            <button
              onClick={() => setCprActive((prev) => !prev)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-xs ${
                cprActive
                  ? "bg-rose-600 text-white animate-pulse"
                  : "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200"
              }`}
            >
              <Activity size={15} />
              <span>{cprActive ? "Stop 100-120 BPM Metronome" : "Start CPR Beat Metronome (110 BPM)"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Visual CPR Pulse Card */}
            <div className="bg-[#F5FAF8] border border-[#dff5ee] rounded-2xl p-5 flex flex-col items-center text-center space-y-3">
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={
                    cprActive
                      ? { scale: [1, 1.25, 1] }
                      : { scale: [1, 1.05, 1] }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: cprActive ? 0.54 : 1.2,
                    ease: "easeInOut",
                  }}
                  className="w-20 h-20 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-600"
                >
                  <HeartPulse size={44} className="text-rose-600" />
                </motion.div>
                {cprActive && (
                  <span className="absolute -top-1 -right-2 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-bold animate-bounce">
                    PUSH
                  </span>
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-gray-800">The 30 : 2 Rule</p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  30 deep chest compressions at 100–120 bpm, followed by 2 rescue breaths.
                </p>
              </div>

              <div className="w-full bg-white rounded-xl p-2.5 border border-[#dff5ee] text-[11px] text-gray-600 space-y-1 text-left">
                <p>• <b>Depth:</b> Push down 2 inches (5 cm) hard and fast in center of chest.</p>
                <p>• <b>Song Rhythm:</b> Match the beat of <i>"Stayin' Alive"</i> by Bee Gees.</p>
                <p>• <b>Recoil:</b> Allow chest to completely rise between each compression.</p>
              </div>
            </div>

            {/* 4-Step AED Walkthrough */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-extrabold text-gray-800 flex items-center gap-1.5">
                <Sparkles size={16} className="text-[#087F68]" />
                How to Use an AED (Automated External Defibrillator)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">Step 1</span>
                  <p className="font-bold text-gray-800">Power On the Device</p>
                  <p className="text-gray-500 text-[11px]">Turn on the AED immediately. Clear, spoken audio instructions will guide you through every action.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">Step 2</span>
                  <p className="font-bold text-gray-800">Attach Electrode Pads</p>
                  <p className="text-gray-500 text-[11px]">Place one pad on the upper-right chest and the other on the lower-left ribcage on bare, dry skin.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">Step 3</span>
                  <p className="font-bold text-gray-800">Stand Clear for Analysis</p>
                  <p className="text-gray-500 text-[11px]">Ensure no one is touching the patient while the device analyzes cardiac rhythm.</p>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">Step 4</span>
                  <p className="font-bold text-gray-800">Deliver Shock & Resume</p>
                  <p className="text-gray-500 text-[11px]">Press shock if instructed. Immediately resume chest compressions for 2 minutes until prompted again.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 4. TOPIC 1: BASIC HUMAN ANATOMY & VITAL SIGNS           */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "vitals") && (
        <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Activity size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Topic 1</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                Basic Human Anatomy and Vital Signs
              </h2>
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            Understanding normal ranges for physiological vitals helps you quickly identify whether someone is experiencing dangerous respiratory, cardiovascular, or neurological distress.
          </p>

          {/* 4 Interactive Vital Signs Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Heart Rate */}
            <div className="p-4 rounded-2xl bg-[#F5FAF8] border border-[#dff5ee] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#087F68] flex items-center gap-1.5">
                  <HeartPulse size={15} /> Pulse / Heart Rate
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#087F68]">Resting</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">60–100</span>
                <span className="text-xs text-gray-500">bpm</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>Danger Signs:</b> Resting rate &gt;120 bpm (tachycardia) or &lt;50 bpm accompanied by fainting or extreme lightheadedness.
              </p>
            </div>

            {/* Blood Pressure */}
            <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                  <Activity size={15} /> Blood Pressure
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">Ideal</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">120 / 80</span>
                <span className="text-xs text-gray-500">mmHg</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>Danger Signs:</b> Systolic &gt;180 or Diastolic &gt;120 is a hypertensive crisis requiring immediate emergency room triage.
              </p>
            </div>

            {/* Respiratory Rate */}
            <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-700 flex items-center gap-1.5">
                  <Wind size={15} /> Respiratory Rate
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">Normal</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">12–20</span>
                <span className="text-xs text-gray-500">breaths/min</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>Danger Signs:</b> Labored breathing, blueish lips, flaring nostrils, or rate &gt;25 breaths/min indicates severe oxygen deficit.
              </p>
            </div>

            {/* Body Temperature */}
            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-700 flex items-center gap-1.5">
                  <Thermometer size={15} /> Temperature
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">Core</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">36.5–37.5</span>
                <span className="text-xs text-gray-500">°C</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>Danger Signs:</b> High-grade fever &gt;38.5 °C (101.3 °F) or hypothermia &lt;35.0 °C (95 °F) can trigger organ failure or seizures.
              </p>
            </div>
          </div>

          {/* 5 Main Body Systems & Early Distress Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50 space-y-2 text-xs">
              <h4 className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <BookOpen size={15} className="text-[#087F68]" />
                The 5 Main Body Systems to Understand
              </h4>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>Cardiovascular:</b> Heart & vessels delivering oxygenated blood to organs.</li>
                <li>• <b>Respiratory:</b> Lungs & trachea providing life-giving gas exchange.</li>
                <li>• <b>Digestive:</b> Stomach, intestines & liver absorbing nutrients & fluids.</li>
                <li>• <b>Nervous:</b> Brain, spinal cord & nerves controlling consciousness and autonomic functions.</li>
                <li>• <b>Musculoskeletal:</b> Skeleton & muscles providing posture, protection & mobility.</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl border border-rose-100 bg-rose-50/40 space-y-2 text-xs">
              <h4 className="font-extrabold text-rose-900 flex items-center gap-1.5">
                <AlertTriangle size={15} className="text-rose-600" />
                Early Signs of Physiological Distress (Act Fast!)
              </h4>
              <ul className="space-y-1.5 text-rose-800">
                <li>• <b>Difficulty breathing:</b> Inability to speak full sentences without gasping.</li>
                <li>• <b>Sudden acute chest pain:</b> Tight pressure radiating to arm, neck or jaw.</li>
                <li>• <b>Acute confusion:</b> Sudden disorientation, incoherent speech or dizziness.</li>
                <li>• <b>Loss of consciousness:</b> Unresponsive to vocal calls or gentle shoulder taps.</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 5. TOPIC 2: FIRST AID AND EMERGENCY RESPONSE             */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "emergency") && (
        <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#087F68] flex items-center justify-center font-bold">
              <ShieldAlert size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#087F68] uppercase tracking-wider">Topic 2</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                First Aid Protocols & Emergency Response
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Wounds & Severe Bleeding */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                Severe Bleeding & Wound Management
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Apply direct, continuous firm pressure with sterile gauze or clean cloth. Elevate the wounded limb above the heart. <b>Never remove soaked bandages</b>—layer more cloth directly on top to preserve blood clotting.
              </p>
            </div>

            {/* Choking (Heimlich Maneuver) */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Choking & Airway Blockage (Heimlich)
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                If the victim cannot speak or cough: Stand behind them, give <b>5 firm back blows</b> between shoulder blades, followed by <b>5 inward-upward abdominal thrusts</b> just above the navel until the object dislodges.
              </p>
            </div>

            {/* Burns & Scalds */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <Flame size={15} className="text-orange-500" />
                Burns & Scalds (Water, Not Ice!)
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Immediately cool under <b>cool, gentle running tap water for 15–20 minutes</b>. <b>Never</b> apply ice, butter, oil, or toothpaste (they trap heat and destroy deeper dermis layers). Cover loosely with clean non-stick film.
              </p>
            </div>

            {/* Fractures & Sprains (R.I.C.E.) */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Fractures, Sprains & Dislocations (R.I.C.E.)
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Follow <b>Rest, Ice, Compression, Elevation</b>. Immobilize the injured bone or joint in the exact position found. Never attempt to push a protruding bone back into place.
              </p>
            </div>
          </div>

          {/* Emergency Calling Framework */}
          <div className="p-4 rounded-2xl bg-[#F5FAF8] border border-[#dff5ee] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-extrabold text-[#172D2A] text-sm flex items-center gap-2">
                <PhoneCall size={16} className="text-[#087F68]" />
                Calling Bangladesh Emergency Hotline (999)
              </h4>
              <p className="text-xs text-gray-600">
                When calling dispatch, provide in order: <b>1) Exact landmark/area</b>, <b>2) Number of victims</b>, <b>3) Conscious/breathing status</b>, <b>4) Any active bleeding or trauma</b>.
              </p>
            </div>
            <a
              href="tel:999"
              className="px-4 py-2.5 rounded-xl bg-[#087F68] text-white font-bold text-xs hover:bg-[#066553] transition whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <PhoneCall size={14} /> Call 999 Hotline
            </a>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 6. TOPIC 3: COMMON DISEASES AND WARNING SIGNS           */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "diseases") && (
        <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <AlertTriangle size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">Topic 3</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                Common Diseases and Critical Warning Signs
              </h2>
            </div>
          </div>

          {/* Stroke F.A.S.T. Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-amber-900 text-sm flex items-center gap-2">
                <Brain size={18} className="text-amber-700" />
                Stroke Recognition — Remember F.A.S.T. (Every Minute Counts!)
              </h3>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900">Critical</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">F</span> - <b>Face Drooping</b>
                <p className="text-gray-500 text-[11px] mt-0.5">Ask the person to smile. Is one side of their face drooping or numb?</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">A</span> - <b>Arm Weakness</b>
                <p className="text-gray-500 text-[11px] mt-0.5">Ask them to raise both arms. Does one arm drift downward?</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">S</span> - <b>Speech Difficulty</b>
                <p className="text-gray-500 text-[11px] mt-0.5">Is speech slurred or strange? Can they repeat a simple sentence?</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">T</span> - <b>Time to Call 999</b>
                <p className="text-gray-500 text-[11px] mt-0.5">If you see any of these signs, call emergency medical help immediately.</p>
              </div>
            </div>
          </div>

          {/* Diabetes: Hypo vs Hyperglycemia Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-900 text-sm">Hypoglycemia (Low Blood Sugar)</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-200 text-rose-800">URGENT</span>
              </div>
              <p className="text-rose-800">
                <b>Symptoms:</b> Cold clammy sweat, trembling, shakiness, sudden confusion, rapid heartbeat, dizziness.
              </p>
              <div className="p-2.5 rounded-xl bg-white border border-rose-100 text-gray-700">
                <b>Immediate Action (Rule of 15):</b> Consume 15 grams of fast-acting sugar (half glass of sweet juice, 3 glucose tablets, or 1 tablespoon honey). Recheck after 15 min.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-900 text-sm">Hyperglycemia (High Blood Sugar)</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-800">MONITOR</span>
              </div>
              <p className="text-amber-800">
                <b>Symptoms:</b> Extreme persistent thirst, frequent urination, dry mouth, blurred vision, fruity breath odor, fatigue.
              </p>
              <div className="p-2.5 rounded-xl bg-white border border-amber-100 text-gray-700">
                <b>Action:</b> Drink plenty of water (no sugar), take prescribed insulin/medication as directed by physician, monitor ketones.
              </div>
            </div>
          </div>

          {/* Hypertension & Heart Attack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-1.5">
              <h4 className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <Activity size={15} className="text-[#087F68]" />
                Hypertension: The Silent Killer
              </h4>
              <p className="text-gray-600">
                Persistent high blood pressure rarely presents outward symptoms until damage has occurred. Regular at-home digital BP checks are mandatory for adults over 30.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-1.5">
              <h4 className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <HeartPulse size={15} className="text-rose-600" />
                Heart Attack Warning Signs
              </h4>
              <p className="text-gray-600">
                Heavy central chest squeezing lasting &gt;5 mins, pain radiating to left shoulder, back or teeth, accompanied by cold sweats and nausea.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 7. TOPIC 4: MEDICATION SAFETY AND MISUSE AWARENESS       */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "medication") && (
        <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
              <Pill size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">Topic 4</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                Medication Safety & Misuse Prevention
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Antibiotic Misuse */}
            <div className="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2">
              <div className="flex items-center gap-1.5 font-extrabold text-purple-900 text-sm">
                <AlertTriangle size={16} className="text-purple-700" />
                Antibiotic Resistance
              </div>
              <p className="text-purple-800 leading-relaxed">
                Antibiotics <b>only kill bacteria</b>, never viral colds or flu. Never stop treatment early even if you feel 100% healed—stopping early breeds antibiotic-resistant superbugs that medications can no longer cure.
              </p>
            </div>

            {/* Paracetamol / OTC Limits */}
            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2">
              <div className="flex items-center gap-1.5 font-extrabold text-[#087F68] text-sm">
                <ShieldCheck size={16} />
                Paracetamol / Napa Safety
              </div>
              <p className="text-gray-700 leading-relaxed">
                Never exceed <b>4,000 mg (8 x 500mg tablets) in 24 hours</b> for an adult. Exceeding this limit causes acute, irreversible liver failure. Avoid combining multi-symptom cold syrups that also contain hidden acetaminophen.
              </p>
            </div>

            {/* Drug Interactions & Storage */}
            <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-2">
              <div className="flex items-center gap-1.5 font-extrabold text-amber-900 text-sm">
                <Droplets size={16} className="text-amber-700" />
                Storage & Interactions
              </div>
              <p className="text-gray-700 leading-relaxed">
                Never store medicines in humid bathrooms or near kitchen stoves; moisture degrades active chemicals. Keep medicines strictly locked away from children in original blister packaging.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 8. TOPICS 5, 6 & 7: LIFESTYLE, MENTAL HEALTH & PREVENTION */}
      {/* ======================================================== */}
      {(selectedCategory === "all" || selectedCategory === "lifestyle" || selectedCategory === "mental" || selectedCategory === "prevention") && (
        <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
              <Utensils size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#087F68] uppercase tracking-wider">Topics 5, 6 & 7</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                Nutrition, Mental Health & Preventive Wellness
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            {/* Topic 5: Nutrition */}
            <div className="space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                <Utensils size={16} className="text-[#087F68]" />
                5. Nutrition & Lifestyle
              </div>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>Hydration:</b> 2–3 liters daily. Check urine color—pale straw indicates adequate fluid balance.</li>
                <li>• <b>Balanced Plate:</b> 50% fiber/greens, 25% lean protein, 25% whole grains.</li>
                <li>• <b>Salt & Sugar:</b> Excessive sodium drives silent arterial stiffening and stroke risk.</li>
                <li>• <b>Sleep:</b> 7–9 hours of non-negotiable nocturnal rest for neuro-repair.</li>
              </ul>
            </div>

            {/* Topic 6: Mental Health */}
            <div className="space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                <Brain size={16} className="text-purple-600" />
                6. Mental Health Awareness
              </div>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>Chronic Anxiety:</b> Persistent dread, racing thoughts, muscle tension & insomnia.</li>
                <li>• <b>Depression Red Flags:</b> Loss of interest in hobbies lasting &gt;2 weeks, chronic fatigue.</li>
                <li>• <b>Grounding Trick:</b> Practice 4-7-8 rhythmic breathing (inhale 4s, hold 7s, exhale 8s).</li>
                <li>• <b>Zero Stigma:</b> Seeking mental counseling is as natural as treating a physical injury.</li>
              </ul>
            </div>

            {/* Topic 7: Preventive Measures */}
            <div className="space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                <ShieldCheck size={16} className="text-emerald-600" />
                7. Preventive Health Measures
              </div>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>Annual Checkups:</b> Fasting blood glucose, lipid profile, CBC and dental cleaning.</li>
                <li>• <b>Vaccines:</b> Up-to-date Tetanus (every 10 yrs), Hepatitis B, and seasonal boosters.</li>
                <li>• <b>Food Hygiene:</b> The 2-hour cooked food refrigeration rule to prevent bacterial toxins.</li>
                <li>• <b>Ergonomics:</b> Maintain neutral spine & 90-degree elbow posture during desk work.</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 9. CRITICAL MEDICAL MYTHS VS FACTS ACCORDION              */}
      {/* ======================================================== */}
      <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <Sparkles size={20} className="text-[#087F68]" />
          <h3 className="text-lg font-extrabold text-[#172D2A]">
            Critical Medical Myths vs. Life-Saving Facts
          </h3>
        </div>

        <div className="space-y-3 text-xs">
          {/* Nosebleed */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden transition">
            <button
              onClick={() => toggleSection("nosebleed")}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              <span>Nosebleed: Should you tilt your head back?</span>
              {expandedSection === "nosebleed" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            <AnimatePresence>
              {expandedSection === "nosebleed" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4 text-gray-600 space-y-1"
                >
                  <p className="text-rose-600 font-semibold">❌ MYTH: Tilting your head back stops the bleeding.</p>
                  <p className="text-emerald-800 font-semibold">✅ FACT: Lean FORWARD and pinch the soft part of the nostrils for 10 full minutes.</p>
                  <p className="text-gray-500 text-[11px]">Tilting back causes blood to run down the throat into the stomach and airway, triggering vomiting or choking.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Seizures */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden transition">
            <button
              onClick={() => toggleSection("seizures")}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              <span>Seizures / Epilepsy: Should you put something in their mouth?</span>
              {expandedSection === "seizures" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            <AnimatePresence>
              {expandedSection === "seizures" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4 text-gray-600 space-y-1"
                >
                  <p className="text-rose-600 font-semibold">❌ MYTH: Insert a spoon, wallet or finger so they don't swallow their tongue.</p>
                  <p className="text-emerald-800 font-semibold">✅ FACT: NEVER put anything into the mouth. It breaks teeth or obstructs the airway.</p>
                  <p className="text-gray-500 text-[11px]">Clear hard objects away, gently roll them onto their side into the recovery position, and time the seizure.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Burns */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden transition">
            <button
              onClick={() => toggleSection("burns")}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              <span>Thermal Burns: Does butter or toothpaste heal burns faster?</span>
              {expandedSection === "burns" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            <AnimatePresence>
              {expandedSection === "burns" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4 text-gray-600 space-y-1"
                >
                  <p className="text-rose-600 font-semibold">❌ MYTH: Putting toothpaste, butter, or raw eggs relieves burns.</p>
                  <p className="text-emerald-800 font-semibold">✅ FACT: Use room-temperature running water for 15–20 minutes only.</p>
                  <p className="text-gray-500 text-[11px]">Home remedies trap thermal heat beneath the skin, increasing scarring and breeding bacterial infections.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 10. CONCLUSION & ACTION BANNER                            */}
      {/* ======================================================== */}
      <section className="bg-gradient-to-r from-[#F5FAF8] to-[#E5F5EF] border border-[#dff5ee] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <h3 className="font-extrabold text-[#172D2A] text-lg sm:text-xl">
            Medical Literacy is a Foundation for Survival
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
            "Medical literacy is not limited to professionals; it's a foundation for survival, awareness, and responsible citizenship. When ordinary people understand essential health principles, societies become healthier, more resilient, and less dependent on emergency interventions."
          </p>
        </div>

        <Link
          to="/patient/emergency"
          className="px-6 py-3.5 rounded-2xl bg-[#087F68] hover:bg-[#066553] text-white font-bold text-xs transition shadow-xs flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <span>Open Emergency Response</span>
          <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}
