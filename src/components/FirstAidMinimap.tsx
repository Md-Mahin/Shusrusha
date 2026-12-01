import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import firstAidMinimapImg from "../assets/first-aid-minimap.jpg";
import {
  HeartPulse,
  Activity,
  Layers,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle,
  ArrowDownCircle,
  Eye,
  Crosshair,
  PackageCheck,
  Stethoscope,
  Lock,
  Unlock
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export interface FirstAidHotspot {
  id: string;
  num: number;
  title: string;
  category: "cpr" | "bandaging" | "transport" | "supplies";
  categoryLabel: string;
  tag: string;
  badgeColor: string;
  x: number; // percentage from left
  y: number; // percentage from top
  intro: string;
  keySteps: [string, string, string];
  proTip: string;
  targetAnchor?: string;
}

export const FIRST_AID_HOTSPOTS: FirstAidHotspot[] = [
  {
    id: "walking-assist",
    num: 1,
    title: "Two-Person Walking Assist",
    category: "transport",
    categoryLabel: "Patient Transport",
    tag: "Conscious Casualty",
    badgeColor: "bg-blue-600",
    x: 12,
    y: 16,
    intro: "Assists a conscious casualty who can bear partial body weight without aggravating leg or cranial injuries.",
    keySteps: [
      "Stand on the casualty's injured/weaker side to provide primary balance.",
      "Bring casualty's nearest arm across your shoulder and hold their wrist firmly.",
      "Wrap your other arm around their waist, stepping synchronously in cadence."
    ],
    proTip: "Never use this assist if spinal, pelvic, or severe femoral trauma is suspected.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "recovery-position",
    num: 2,
    title: "Lateral Recovery Position",
    category: "cpr",
    categoryLabel: "Airway & Respiration",
    tag: "Unconscious / Breathing",
    badgeColor: "bg-rose-600",
    x: 33,
    y: 12,
    intro: "Maintains an open airway and prevents aspiration of vomit or saliva in an unconscious person who is breathing normally.",
    keySteps: [
      "Kneel beside casualty; extend nearest arm at right angles to body, palm up.",
      "Cross far arm across their chest; bend far knee up with foot flat on floor.",
      "Gently roll casualty towards you onto their side; gently tilt head back to open airway."
    ],
    proTip: "Keep top hand under their cheek to stabilize the head and keep the mouth angled downward.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "choking-heimlich",
    num: 3,
    title: "Choking: Heimlich Maneuver",
    category: "cpr",
    categoryLabel: "Airway & Respiration",
    tag: "Life-Threatening Airway Block",
    badgeColor: "bg-amber-600",
    x: 53,
    y: 18,
    intro: "Rapidly dislodges foreign obstructions from the windpipe when a victim cannot breathe, speak, or cough.",
    keySteps: [
      "Stand behind the victim with one foot between theirs for balance; lean them forward.",
      "Make a fist with thumb placed just above the navel and below the ribcage.",
      "Grasp fist with your other hand; deliver quick, forceful upward and inward thrusts."
    ],
    proTip: "Alternate with 5 sharp back blows between shoulder blades. If victim loses consciousness, begin CPR immediately.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "gurney-transport",
    num: 4,
    title: "Paramedic Wheeled Gurney Transit",
    category: "transport",
    categoryLabel: "Patient Transport",
    tag: "Clinical Stretcher",
    badgeColor: "bg-blue-600",
    x: 79,
    y: 21,
    intro: "Rapid clinical transit of immobilized trauma patients with active monitoring towards emergency surgery or ICU.",
    keySteps: [
      "Fasten patient securely with chest, hip, and limb restraint harnesses.",
      "Position lead rescuer at head to constantly monitor airway, pulse, and consciousness.",
      "Roll feet-first smoothly across ramps and thresholds to preserve vestibular stability."
    ],
    proTip: "Ensure IV lines, catheter bags, and oxygen tubes are secured safely inside the side rails.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "arm-bandaging",
    num: 5,
    title: "Forearm Wound Dressing & Bandage",
    category: "bandaging",
    categoryLabel: "Wound & Fracture Care",
    tag: "Hemorrhage Control",
    badgeColor: "bg-emerald-600",
    x: 32,
    y: 33,
    intro: "Controls arterial or venous limb hemorrhage and shields open lacerations against secondary bacterial infection.",
    keySteps: [
      "Apply firm direct pressure over a sterile gauze pad placed directly on the wound.",
      "Wrap elastic roller bandage from distal (wrist) towards proximal in spiral turns.",
      "Fasten bandage securely, ensuring blood circulation (finger capillary refill < 2 sec) is preserved."
    ],
    proTip: "Never remove a blood-soaked pad; add new sterile dressings on top to protect nascent blood clots.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "cradle-carry",
    num: 6,
    title: "One-Person Emergency Cradle Carry",
    category: "transport",
    categoryLabel: "Patient Transport",
    tag: "Rapid Evacuation",
    badgeColor: "bg-blue-600",
    x: 51,
    y: 46,
    intro: "Rapid single-rescuer evacuation for pediatric patients or lightweight casualties away from active immediate hazards.",
    keySteps: [
      "Squat beside casualty with straight spine, engaging legs rather than back muscles.",
      "Pass one arm beneath their bent knees and other arm behind their mid-back.",
      "Lift smoothly in one fluid motion, keeping the casualty's center of mass close to your chest."
    ],
    proTip: "Only suitable for responsive, lightweight patients with zero signs of spinal fracture.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "spinal-immobilization",
    num: 7,
    title: "Full Spinal & Cervical Immobilization",
    category: "transport",
    categoryLabel: "Trauma Stabilization",
    tag: "High-Velocity Trauma",
    badgeColor: "bg-purple-600",
    x: 16,
    y: 51,
    intro: "Prevents irreversible spinal cord transection following vehicular crashes, high falls, or head strikes.",
    keySteps: [
      "Apply manual in-line cervical stabilization immediately, holding head neutral.",
      "Fit a rigid cervical collar without flexing, hyperextending, or rotating the neck.",
      "Log-roll casualty in unison onto a rigid spine board; strap torso, hips, and head blocks securely."
    ],
    proTip: "Never adjust or twist the casualty's neck angle if resistance or muscle spasm is encountered.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "cpr-compressions",
    num: 8,
    title: "Adult CPR: Chest Compressions",
    category: "cpr",
    categoryLabel: "Cardiac Emergency",
    tag: "Highest Critical Priority",
    badgeColor: "bg-rose-600",
    x: 65,
    y: 55,
    intro: "Provides vital artificial circulation to oxygenate the brain and myocardium during sudden cardiac arrest.",
    keySteps: [
      "Position heel of one hand in center of bare chest (lower half of sternum); interlock other hand.",
      "Lock elbows straight, shoulders directly over chest; compress hard and fast at 100–120 BPM.",
      "Compress 5–6 cm (2–2.4 inches) deep and allow full chest recoil between every push."
    ],
    proTip: "Maintain a steady rhythm of about 2 compressions per second (100–120 BPM). Minimize pauses to under 10 seconds until AED arrives.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "leg-splinting",
    num: 9,
    title: "Lower Limb Splinting & Bandaging",
    category: "bandaging",
    categoryLabel: "Wound & Fracture Care",
    tag: "Fracture Stabilization",
    badgeColor: "bg-emerald-600",
    x: 87,
    y: 45,
    intro: "Immobilizes fractured tibia/fibula or patella, preventing laceration of arteries and mitigating traumatic shock.",
    keySteps: [
      "Gently support the limb above and below the suspected fracture line without straightening it.",
      "Position a padded rigid splint (or anatomical splint against sound leg) alongside the limb.",
      "Secure bandages snugly above and below the joint; verify warmth and pulse at the foot."
    ],
    proTip: "If bone ends are exposed (compound fracture), cover with sterile moist gauze without pushing them back.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "field-stretcher",
    num: 10,
    title: "Two-Person Canvas Field Stretcher",
    category: "transport",
    categoryLabel: "Patient Transport",
    tag: "Field Evacuation",
    badgeColor: "bg-blue-600",
    x: 23,
    y: 69,
    intro: "Safely transports non-ambulatory patients across rugged outdoor terrain or narrow passages where vehicles cannot enter.",
    keySteps: [
      "Rescuers face each other at opposite handles; lift in unison on synchronized command.",
      "Walk out of step (front bearer steps right foot first, rear bearer steps left) to prevent swaying.",
      "Carry patient feet-first on flat ground so rear rescuer can continuously observe their condition."
    ],
    proTip: "Never run while carrying a stretcher. Walk smoothly and communicate all surface irregularities.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "rescue-breathing",
    num: 11,
    title: "Rescue Breathing (Artificial Respiration)",
    category: "cpr",
    categoryLabel: "Airway & Respiration",
    tag: "Oxygen Deprivation / Drowning",
    badgeColor: "bg-rose-600",
    x: 26,
    y: 87,
    intro: "Restores oxygen delivery to vital organs during respiratory arrest, opioid overdose, or submersion accidents.",
    keySteps: [
      "Perform Head-Tilt Chin-Lift maneuver to lift tongue away from posterior pharyngeal wall.",
      "Pinch the casualty's soft nostrils closed using thumb and index finger.",
      "Form complete seal over their mouth; deliver 2 normal breaths (1 sec each), watching for chest rise."
    ],
    proTip: "If untrained or unwilling to deliver breaths, deliver continuous hands-only chest compressions.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "head-bandage",
    num: 12,
    title: "Cranial Gauze Cap Dressing",
    category: "bandaging",
    categoryLabel: "Wound & Fracture Care",
    tag: "Cranial Trauma",
    badgeColor: "bg-emerald-600",
    x: 45,
    y: 80,
    intro: "Controls profuse scalp bleeding while protecting suspected cranial trauma from dirt and external pressure.",
    keySteps: [
      "Place sterile absorbent gauze compress directly over the scalp laceration.",
      "Wrap conforming roller gauze horizontally around brow and occiput to anchor dressing.",
      "Fold recurrent strips back-and-forth across the skull crown, locking with final circular wraps."
    ],
    proTip: "Never apply heavy direct pressure if a depressed skull fracture or cerebrospinal fluid leak is noted.",
    targetAnchor: "#first-aid-section"
  },
  {
    id: "trauma-kit",
    num: 13,
    title: "Emergency First Aid Trauma Kit",
    category: "supplies",
    categoryLabel: "Essential Medical Gear",
    tag: "Standard Equipment",
    badgeColor: "bg-amber-600",
    x: 82,
    y: 79,
    intro: "Essential first-responder materials and medical supplies required for immediate home and workplace trauma stabilization.",
    keySteps: [
      "Sterile gauze dressings, triangular bandages, and conforming elastic roller wraps.",
      "Medical adhesive paper tape, antiseptic disinfectant chlorhexidine, and sterile saline wash.",
      "Heavy-duty trauma shears, fine tweezers, CPR pocket mask, and sterile nitrile gloves."
    ],
    proTip: "Audit kit expiration dates every 6 months and replenish sterile materials immediately after any emergency use.",
    targetAnchor: "#first-aid-section"
  }
];

export default function FirstAidMinimap() {
  const { t, isBn } = useLanguage();
  const [lockedHotspotId, setLockedHotspotId] = useState<string | null>(null);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const [activeHotspotId, setActiveHotspotId] = useState<string>("cpr-compressions");
  const [filterCategory, setFilterCategory] = useState<"all" | "cpr" | "bandaging" | "transport" | "supplies">("all");

  const toggleLock = (spotId: string) => {
    if (lockedHotspotId === spotId) {
      setLockedHotspotId(null);
    } else {
      setLockedHotspotId(spotId);
      setActiveHotspotId(spotId);
    }
  };

  const activeSpot =
    FIRST_AID_HOTSPOTS.find((h) => {
      if (lockedHotspotId) {
        return h.id === lockedHotspotId;
      }
      return h.id === (hoveredHotspotId || activeHotspotId);
    }) || FIRST_AID_HOTSPOTS[7]; // Default to CPR

  const isLocked = !!lockedHotspotId;

  return (
    <section className="bg-white border border-[#E7EFEB] rounded-3xl p-5 sm:p-7 shadow-xs space-y-6 relative overflow-hidden">
      {/* Background ambient medical grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: "radial-gradient(#087F68 0.75px, transparent 0.75px)",
          backgroundSize: "24px 24px"
        }}
      />

      {/* ---------------------------------------------------- */}
      {/* 1. HEADER & CONTROLS                                 */}
      {/* ---------------------------------------------------- */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DFF5EE] text-[#087F68] text-xs font-bold">
            <Crosshair size={14} className="animate-spin" style={{ animationDuration: "12s" }} />
            <span>{t("Interactive Isometric Minimap", "ইন্টারেক্টিভ মিনিম্যাপ")}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#087F68] animate-ping" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#172D2A] tracking-tight flex items-center gap-2">
            {t("First Aid Emergency Response Minimap", "প্রাথমিক চিকিৎসা ও জরুরি মিনিম্যাপ")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl">
            {t("Hover to preview or click any pin to lock into illustrated step-by-step first aid protocols and critical precautions.", "প্রিভিউ দেখতে হোভার করুন অথবা ধাপে ধাপে প্রাথমিক চিকিৎসা নির্দেশনা দেখতে যেকোনো পিনে ক্লিক করে লক করুন।")}
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center flex-wrap gap-1.5 text-xs font-bold">
          {[
            { id: "all", label: t("All Scenarios (13)", "সকল দৃশ্যপট (১৩)"), icon: Layers },
            { id: "cpr", label: t("Airway & CPR", "শ্বাসনালী ও CPR"), icon: HeartPulse, color: "text-rose-600" },
            { id: "bandaging", label: t("Wounds & Splints", "ক্ষত ও ব্যান্ডেজ"), icon: Stethoscope, color: "text-emerald-600" },
            { id: "transport", label: t("Patient Transport", "রোগী স্থানান্তর"), icon: Activity, color: "text-blue-600" },
            { id: "supplies", label: t("Trauma Supplies", "জরুরি সরঞ্জাম"), icon: PackageCheck, color: "text-amber-600" }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = filterCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id as typeof filterCategory)}
                className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? "bg-[#087F68] text-white shadow-xs"
                    : "bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200"
                }`}
              >
                <Icon size={13} className={isSelected ? "text-white" : tab.color} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 2. MINIMAP VISUAL CANVAS & DOCKED INSPECTOR GRID     */}
      {/* ---------------------------------------------------- */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Map Visual Stage (Left 7 Cols) */}
        <div
          className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 shadow-inner overflow-hidden relative group select-none flex flex-col"
        >
          {/* Top Bar inside Map Stage - dedicated bar above photo to prevent any clipping */}
          <div className="bg-gray-50/95 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between text-xs relative z-20">
            <div className="flex items-center gap-2 font-semibold text-gray-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t("Interactive Guide", "ইন্টারেক্টিভ গাইড")}</span>
              <span className="text-gray-300">|</span>
              <span className="text-[#087F68] font-bold">{t("13 Scenarios", "১৩টি ধাপ")}</span>
            </div>
            <div>
              {lockedHotspotId ? (
                <button
                  type="button"
                  onClick={() => setLockedHotspotId(null)}
                  className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                  title={t("Click to unlock guide", "আনলক করতে ক্লিক করুন")}
                >
                  <Lock size={12} className="text-amber-700" />
                  <span>{isBn ? `লক করা: #${activeSpot.num} (আনলক করতে ক্লিক)` : `Locked: #${activeSpot.num} (Click to unlock)`}</span>
                </button>
              ) : (
                <span className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-gray-600 text-[11px] font-semibold flex items-center gap-1.5 shadow-2xs">
                  <Eye size={12} className="text-gray-400" />
                  <span>{t("Hover to preview • Click pin to lock", "প্রিভিউ দেখতে হোভার • লক করতে ক্লিক করুন")}</span>
                </span>
              )}
            </div>
          </div>

          {/* Minimap Illustration Image Stage - Padded down with generous headroom */}
          <div className="w-full relative flex items-center justify-center p-4 sm:p-6 pt-6 sm:pt-8 pb-4">
            <div className="relative w-full aspect-square max-w-[540px] max-h-[540px]">
              <img
                src={firstAidMinimapImg}
                alt="First Aid Emergency Minimap Illustration"
                className="w-full h-full object-contain pointer-events-none transition duration-500"
              />

              {/* Hotspot Pins Overlay */}
              {FIRST_AID_HOTSPOTS.map((spot) => {
                const isFilteredIn = filterCategory === "all" || spot.category === filterCategory;
                const isSpotLocked = lockedHotspotId === spot.id;
                const isSpotActive = activeSpot.id === spot.id;
                const isSpotHovered = hoveredHotspotId === spot.id;
                const isHighlighted = isSpotLocked || isSpotActive || isSpotHovered;

                // Distinct category styles
                let pinBg = "bg-rose-500 text-white";
                let ringColor = "border-rose-400";
                if (spot.category === "bandaging") {
                  pinBg = "bg-[#087F68] text-white";
                  ringColor = "border-emerald-400";
                } else if (spot.category === "transport") {
                  pinBg = "bg-blue-600 text-white";
                  ringColor = "border-blue-400";
                } else if (spot.category === "supplies") {
                  pinBg = "bg-amber-500 text-white";
                  ringColor = "border-amber-400";
                }

                return (
                  <div
                    key={spot.id}
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      transform: "translate(-50%, -50%)"
                    }}
                    className={`absolute z-30 transition-all duration-300 cursor-pointer ${
                      isFilteredIn ? "opacity-100 scale-100" : "opacity-25 scale-75 pointer-events-none"
                    }`}
                    onMouseEnter={() => setHoveredHotspotId(spot.id)}
                    onMouseLeave={() => setHoveredHotspotId(null)}
                    onClick={() => toggleLock(spot.id)}
                    title={
                      isSpotLocked
                        ? `Scenario #${spot.num}: ${spot.title} (Locked - click to unlock)`
                        : `Scenario #${spot.num}: ${spot.title} (Click to lock)`
                    }
                  >
                    {/* Outer Pulsing Radar Ring */}
                    {isHighlighted && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0.8 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                        className={`absolute -inset-1 rounded-full border-[1.5px] ${
                          isSpotLocked ? "border-amber-400" : ringColor
                        } pointer-events-none`}
                      />
                    )}

                    {/* Hotspot Button (Sleek Compact Size with Lock indicator) */}
                    <motion.div
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.92 }}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-[10px] sm:text-[11px] shadow-sm border-[1.5px] border-white transition-all duration-200 relative ${pinBg} ${
                        isSpotLocked
                          ? "ring-3 ring-amber-400 ring-offset-2 scale-125 shadow-lg brightness-110"
                          : isHighlighted
                          ? "ring-2 ring-[#087F68] ring-offset-1 scale-115 shadow-md"
                          : "hover:brightness-110"
                      }`}
                    >
                      {spot.num}
                      {isSpotLocked && (
                        <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-sm">
                          <Lock size={8} />
                        </span>
                      )}
                    </motion.div>

                    {/* Micro hover pill label (appears on desktop hover or when locked) */}
                    {(isSpotHovered || isSpotLocked) && (
                      <motion.div
                        initial={{ opacity: 0, y: 4, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.9 }}
                        className={`absolute left-1/2 -translate-x-1/2 -top-7 whitespace-nowrap px-2 py-0.5 rounded-lg text-[10px] font-bold shadow-lg pointer-events-none hidden sm:flex items-center gap-1 z-40 ${
                          isSpotLocked
                            ? "bg-amber-600 text-white"
                            : "bg-gray-900/90 backdrop-blur-xs text-white"
                        }`}
                      >
                        {isSpotLocked && <Lock size={9} />}
                        <span>{t(spot.title)}</span>
                        {isSpotLocked && <span className="text-[9px] opacity-80">({t("Locked", "লক করা")})</span>}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick hint footer bar inside map */}
          <div className="bg-gray-50 border-t border-gray-200 px-4 py-2.5 flex items-center justify-between text-xs text-gray-500 mt-auto">
            <div className="flex items-center gap-2">
              {lockedHotspotId ? (
                <button
                  type="button"
                  onClick={() => setLockedHotspotId(null)}
                  className="flex items-center gap-1.5 text-amber-700 hover:text-amber-800 font-bold transition cursor-pointer"
                >
                  <Lock size={13} className="text-amber-600" />
                  <span>{isBn ? `পিন #${activeSpot.num} বা এখানে ক্লিক করে আনলক করুন` : `Click pin #${activeSpot.num} or here to unlock`}</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5 text-gray-600 font-medium">
                  <Sparkles size={14} className="text-[#087F68]" />
                  <span>{t("Click any pin to lock inspection", "নির্দেশনা লক করতে পিনে ক্লিক করুন")}</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="flex items-center gap-1 text-rose-600">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> {t("Airway/CPR", "শ্বাসনালী/CPR")}
              </span>
              <span className="flex items-center gap-1 text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> {t("Wounds", "ক্ষত")}
              </span>
              <span className="flex items-center gap-1 text-blue-600">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> {t("Transport", "স্থানান্তর")}
              </span>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* 3. DOCKED ACTIVE PROTOCOL INSPECTOR (Right 5 Cols)   */}
        {/* ---------------------------------------------------- */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#F4FAF7] to-white rounded-2xl border border-[#D5EAE2] p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpot.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Top Meta Pill & Lock Toggle */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shadow-xs text-white ${
                      isLocked ? "bg-amber-600" : "bg-[#087F68]"
                    }`}
                  >
                    {activeSpot.num}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#087F68]">
                    {t(activeSpot.categoryLabel)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Lock/Unlock Toggle Button */}
                  <button
                    type="button"
                    onClick={() => toggleLock(activeSpot.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs ${
                      isLocked
                        ? "bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900"
                        : "bg-white hover:bg-emerald-50 border border-gray-200 text-gray-600 hover:text-[#087F68]"
                    }`}
                    title={isLocked ? t("Click to unlock", "আনলক করুন") : t("Click to lock this scenario", "এই ধাপ লক করুন")}
                  >
                    {isLocked ? (
                      <>
                        <Lock size={12} className="text-amber-700" />
                        <span>{t("Locked", "লক করা")}</span>
                        <Unlock size={11} className="text-amber-600 opacity-60 ml-0.5" />
                      </>
                    ) : (
                      <>
                        <Unlock size={12} className="text-gray-400" />
                        <span>{t("Lock", "লক")}</span>
                      </>
                    )}
                  </button>

                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#D5EAE2] text-gray-700 shadow-2xs">
                    {t(activeSpot.tag)}
                  </span>
                </div>
              </div>

              {/* Title & Intro */}
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#172D2A] leading-snug">
                  {t(activeSpot.title)}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t(activeSpot.intro)}
                </p>
              </div>

              {/* 3 Key Immediate Steps */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#087F68]" />
                  <span>{t("Immediate Action Sequence", "তাৎক্ষণিক করণীয় ধাপ")}</span>
                </h4>

                <div className="space-y-2">
                  {activeSpot.keySteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-[#E3EFE9] text-xs text-gray-800 shadow-2xs"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#EAF7F2] text-[#087F68] font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{t(step)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro-Tip Alert Box */}
              <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/70 text-amber-900 text-xs flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">{t("Crucial Safety Rule:", "গুরুত্বপূর্ণ সতর্কতা:")} </span>
                  <span className="text-amber-800">{t(activeSpot.proTip)}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Action Footer */}
          <div className="pt-3 border-t border-[#D5EAE2] flex items-center justify-between gap-3">
            <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
              {isLocked ? (
                <button
                  type="button"
                  onClick={() => setLockedHotspotId(null)}
                  className="text-amber-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Unlock size={12} />
                  <span>{t("Click to unlock view", "আনলক করতে ক্লিক করুন")}</span>
                </button>
              ) : (
                <span className="flex items-center gap-1 text-gray-400">
                  <Info size={12} />
                  <span>{t("Click pin to lock view", "লক করতে পিনে ক্লিক করুন")}</span>
                </span>
              )}
            </div>

            <a
              href={activeSpot.targetAnchor || "#first-aid-section"}
              className="px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition shadow-xs flex items-center gap-1.5"
            >
              <span>{t("Explore Detailed Guide", "বিস্তারিত গাইড দেখুন")}</span>
              <ArrowDownCircle size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
