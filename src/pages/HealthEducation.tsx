import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import FirstAidMinimap from "../components/FirstAidMinimap";
import VaccinationGuide from "../components/VaccinationGuide";
import HealthEducationAnimation from "../components/HealthEducationAnimation";
import { useLanguage } from "../context/LanguageContext";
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
  | "vaccination"
  | "emergency"
  | "vitals"
  | "diseases"
  | "medication"
  | "lifestyle"
  | "mental"
  | "prevention";

export default function HealthEducation() {
  const { t, isBn } = useLanguage();
  const [activeTopic, setActiveTopic] = useState<TopicCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>("cpr-guide");

  const toggleSection = (id: string) => {
    setExpandedSection((prev) => (prev === id ? null : id));
  };

  const handleRedirectToSection = (topicId: TopicCategory, targetSectionId?: string) => {
    setActiveTopic(topicId);
    if (targetSectionId) {
      document.getElementById(targetSectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const categoryNavItems: { id: TopicCategory; targetId?: string; label: string }[] = [
    { id: "all", targetId: "first-aid-minimap-section", label: t("All Topics") },
    { id: "vaccination", targetId: "vaccination-section", label: t("💉 Vaccines & Baby Doses", "💉 টিকা ও শিশু ডোজ") },
    { id: "emergency", targetId: "first-aid-section", label: t("🚨 First Aid & CPR", "🚨 প্রাথমিক চিকিৎসা") },
    { id: "vitals", targetId: "vitals-section", label: t("💓 Vital Signs", "💓 ভাইটাল সাইনস") },
    { id: "diseases", targetId: "diseases-section", label: t("⚠️ Disease Signs", "⚠️ রোগের লক্ষণ") },
    { id: "medication", targetId: "medication-section", label: t("💊 Medicine Safety", "💊 ওষুধ নিরাপত্তা") },
    { id: "lifestyle", targetId: "lifestyle-section", label: t("🥗 Nutrition & Sleep", "🥗 পুষ্টি ও ঘুম") },
    { id: "mental", targetId: "mental-section", label: t("🧠 Mental Health", "🧠 মানসিক স্বাস্থ্য") },
    { id: "prevention", targetId: "prevention-section", label: t("🛡️ Preventive Care", "🛡️ রোগ প্রতিরোধ") },
  ];

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* 0. Top Animated Essential Health Education Banner */}
      <HealthEducationAnimation />

      {/* ======================================================== */}
      {/* 1 & 2. REDUCED HERO DIV (LEFT) + CATEGORY REDIRECTS (RIGHT) */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-4 items-stretch">
        {/* Reduced Green Hero Div */}
        <section className="bg-gradient-to-br from-[#087F68] to-[#055B4B] rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden shadow-sm flex flex-col justify-between">
          {/* Decorative background shapes scaled down */}
          <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute right-20 -top-10 w-32 h-32 rounded-full bg-[#dff5ee]/10 pointer-events-none" />

          <div className="relative z-10 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs text-[11px] font-semibold text-emerald-100">
              <GraduationCap size={13} aria-hidden="true" />
              <span>{t("Essential Medical Knowledge for Non-Doctors")}</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
              {t("Life-Saving Health Education & Emergency First Aid")}
            </h1>

            <p className="text-emerald-100/90 text-xs sm:text-[13px] leading-relaxed">
              {t("Every individual, regardless of profession, should possess basic medical knowledge. Such information is essential for preventing avoidable emergencies, making informed health decisions, and providing initial support when professional help is not immediately available.", "পেশা নির্বিশেষে প্রত্যেকেরই প্রাথমিক চিকিৎসা জ্ঞান থাকা জরুরি। এটি অনাকাঙ্ক্ষিত জরুরি পরিস্থিতি এড়াতে, সচেতন স্বাস্থ্য সিদ্ধান্ত নিতে এবং চিকিৎসক পৌঁছানোর আগে প্রাথমিক সহায়তা দিতে সাহায্য করে।")}
            </p>
          </div>

          <div className="relative z-10 pt-3 flex flex-wrap gap-2">
            <Link
              to="/patient/emergency"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/20 text-white font-bold text-xs transition border border-white/25 inline-flex items-center gap-1.5"
            >
              <PhoneCall size={13} aria-hidden="true" />
              <span>{t("Emergency Assistance & Radar", "জরুরি সহায়তা ও রাডার")}</span>
            </Link>
          </div>
        </section>

        {/* Side Category Quick-Redirect Panel */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("Search symptoms, CPR, vital ranges, medications...", "উপসর্গ, সিপিআর বা ওষুধের তথ্য খুঁজুন...")}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-gray-50 border border-[#E7EFEB] text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#087F68] focus:ring-1 focus:ring-[#087F68] transition"
            />
          </div>

          {/* Topic Section Redirect Buttons */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              {t("Jump to Section", "বিভাগে যান")}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-semibold">
              {categoryNavItems.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleRedirectToSection(tab.id, tab.targetId)}
                  aria-pressed={activeTopic === tab.id}
                  className={`px-2 py-2 rounded-xl transition text-left whitespace-nowrap cursor-pointer ${
                    activeTopic === tab.id
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-[#F5FAF8] border border-[#E7EFEB] text-[#172D2A] hover:border-[#087F68]/40 hover:bg-emerald-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2.5. ANIMATED FIRST AID MINIMAP                         */}
      {/* ======================================================== */}
      <div id="first-aid-minimap-section" className="pt-1 sm:pt-2 scroll-mt-6">
        <FirstAidMinimap />
      </div>

      {/* ======================================================== */}
      {/* 3. INTERACTIVE HERO: CPR METRONOME & AED SIMULATOR        */}
      {/* ======================================================== */}
      <section id="first-aid-section" className="scroll-mt-6 bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <HeartPulse size={22} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">{t("High-Priority Skill", "অত্যন্ত জরুরি দক্ষতা")}</span>
                <h2 className="text-xl font-extrabold text-[#172D2A]">
                  {t("CPR (Cardiopulmonary Resuscitation) & AED Guide", "CPR ও AED ব্যবহারের নির্দেশিকা")}
                </h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Visual CPR Pulse Card */}
            <div className="bg-[#F5FAF8] border border-[#dff5ee] rounded-2xl p-5 flex flex-col items-center text-center space-y-3">
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.1,
                    ease: "easeInOut",
                  }}
                  className="w-20 h-20 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-600"
                >
                  <HeartPulse size={44} className="text-rose-600" />
                </motion.div>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-800">{t("The 30 : 2 Rule", "৩০ : ২ নিয়ম")}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {t("30 deep chest compressions at 100–120 bpm, followed by 2 rescue breaths.", "মিনিটে ১০০–১২০ গতিতে ৩০ বার বুকে চাপ এবং এরপর ২ বার শ্বাসপ্রশ্বাস।")}
                </p>
              </div>

              <div className="w-full bg-white rounded-xl p-2.5 border border-[#dff5ee] text-[11px] text-gray-600 space-y-1 text-left">
                <p>• <b>{t("Depth:", "গভীরতা:")}</b> {t("Push down 2 inches (5 cm) hard and fast in center of chest.", "বুকের মাঝখানে ২ ইঞ্চি (৫ সেমি) গভীরে দ্রুত চাপ দিন।")}</p>
                <p>• <b>{t("Pace Rhythm:", "চাপের গতি:")}</b> {t("About 2 steady compressions per second (100–120 BPM).", "প্রতি সেকেন্ডে প্রায় ২ বার করে একটানা চাপ দিন (মিনিটে ১০০–১২০ বার)।")}</p>
                <p>• <b>{t("Recoil:", "প্রত্যাবর্তন:")}</b> {t("Allow chest to completely rise between each compression.", "প্রতি চাপের পর বুক সম্পূর্ণ উপরে উঠতে দিন।")}</p>
              </div>
            </div>

            {/* 4-Step AED Walkthrough */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-extrabold text-gray-800 flex items-center gap-1.5">
                <Sparkles size={16} className="text-[#087F68]" />
                {t("How to Use an AED (Automated External Defibrillator)", "AED (Automated External Defibrillator) ব্যবহারের নিয়ম")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">{t("Step 1", "ধাপ ১")}</span>
                  <p className="font-bold text-gray-800">{t("Power On the Device", "ডিভাইস চালু করুন")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Turn on the AED immediately. Clear, spoken audio instructions will guide you through every action.", "দ্রুত AED চালু করুন। অডিও নির্দেশনা আপনাকে প্রতিটি ধাপে পথ দেখাবে।")}</p>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">{t("Step 2", "ধাপ ২")}</span>
                  <p className="font-bold text-gray-800">{t("Attach Electrode Pads", "ইলেকট্রোড প্যাড লাগান")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Place one pad on the upper-right chest and the other on the lower-left ribcage on bare, dry skin.", "একটি প্যাড বুকের ডান পাশে উপরে এবং অন্যটি বাম পাঁজরের নিচে শুষ্ক ত্বকে লাগান।")}</p>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">{t("Step 3", "ধাপ ৩")}</span>
                  <p className="font-bold text-gray-800">{t("Stand Clear for Analysis", "বিশ্লেষণের সময় দূরে থাকুন")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Ensure no one is touching the patient while the device analyzes cardiac rhythm.", "ডিভাইস হৃদস্পন্দন বিশ্লেষণ করার সময় রোগীকে কেউ স্পর্শ করবেন না।")}</p>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/70 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#087F68] font-bold text-[10px]">{t("Step 4", "ধাপ ৪")}</span>
                  <p className="font-bold text-gray-800">{t("Deliver Shock & Resume", "শক দিন ও CPR চালিয়ে যান")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Press shock if instructed. Immediately resume chest compressions for 2 minutes until prompted again.", "নির্দেশ দিলে শক বাটনে চাপ দিন এবং সাথে সাথেই ২ মিনিট বুকে চাপ দিন।")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* ======================================================== */}
      {/* 3.5. VACCINATION & IMMUNIZATION GUIDE                   */}
      {/* ======================================================== */}
      <div id="vaccination-section" className="scroll-mt-6">
        <VaccinationGuide />
      </div>

      {/* ======================================================== */}
      {/* 4. TOPIC 1: BASIC HUMAN ANATOMY & VITAL SIGNS           */}
      {/* ======================================================== */}
      <section id="vitals-section" className="scroll-mt-6 bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Activity size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">{t("Topic 1", "বিষয় ১")}</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                {t("Basic Human Anatomy and Vital Signs", "মানবদেহের মৌলিক গঠন ও ভাইটাল সাইনস")}
              </h2>
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            {t("Understanding normal ranges for physiological vitals helps you quickly identify whether someone is experiencing dangerous respiratory, cardiovascular, or neurological distress.", "শরীরের স্বাভাবিক ভাইটাল সাইনসের মাত্রা জানা থাকলে কেউ শ্বাসকষ্ট, হৃদরোগ বা স্নায়বিক সংকটে পড়েছে কি না তা দ্রুত শনাক্ত করা যায়।")}
          </p>

          {/* 4 Interactive Vital Signs Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Heart Rate */}
            <div className="p-4 rounded-2xl bg-[#F5FAF8] border border-[#dff5ee] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#087F68] flex items-center gap-1.5">
                  <HeartPulse size={15} /> {t("Pulse / Heart Rate", "নাড়ি / হৃদস্পন্দন")}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#087F68]">{t("Resting", "বিশ্রামে")}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">60–100</span>
                <span className="text-xs text-gray-500">bpm</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>{t("Danger Signs:", "বিপদ সংকেত:")}</b> {t("Resting rate >120 bpm (tachycardia) or <50 bpm accompanied by fainting or extreme lightheadedness.", "বিশ্রাম অবস্থায় >120 bpm বা <50 bpm এবং মাথা ঘোরা বা অজ্ঞান হওয়া।")}
              </p>
            </div>

            {/* Blood Pressure */}
            <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                  <Activity size={15} /> {t("Blood Pressure", "রক্তচাপ (BP)")}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">{t("Ideal", "আদর্শ")}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">120 / 80</span>
                <span className="text-xs text-gray-500">mmHg</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>{t("Danger Signs:", "বিপদ সংকেত:")}</b> {t("Systolic >180 or Diastolic >120 is a hypertensive crisis requiring immediate emergency room triage.", "সিস্টোলিক >180 বা ডায়াস্টোলিক >120 হলে তাৎক্ষণিক জরুরি চিকিৎসা প্রয়োজন।")}
              </p>
            </div>

            {/* Respiratory Rate */}
            <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-700 flex items-center gap-1.5">
                  <Wind size={15} /> {t("Respiratory Rate", "শ্বাস-প্রশ্বাসের হার")}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">{t("Normal", "স্বাভাবিক")}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">12–20</span>
                <span className="text-xs text-gray-500">{t("breaths/min", "বার/মিনিট")}</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>{t("Danger Signs:", "বিপদ সংকেত:")}</b> {t("Labored breathing, blueish lips, flaring nostrils, or rate >25 breaths/min indicates severe oxygen deficit.", "কষ্টকর শ্বাস, ঠোঁট নীল হওয়া বা >25 বার/মিনিট গুরুতর অক্সিজেন ঘাটতির লক্ষণ।")}
              </p>
            </div>

            {/* Body Temperature */}
            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-700 flex items-center gap-1.5">
                  <Thermometer size={15} /> {t("Temperature", "শরীরের তাপমাত্রা")}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">{t("Core", "স্বাভাবিক")}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-[#172D2A]">36.5–37.5</span>
                <span className="text-xs text-gray-500">°C</span>
              </div>
              <p className="text-[11px] text-gray-500">
                <b>{t("Danger Signs:", "বিপদ সংকেত:")}</b> {t("High-grade fever >38.5 °C (101.3 °F) or hypothermia <35.0 °C (95 °F) can trigger organ failure or seizures.", "তীব্র জ্বর >38.5 °C বা হাইপোথার্মিয়া <35.0 °C খিঁচুনি বা অঙ্গহানির কারণ হতে পারে।")}
              </p>
            </div>
          </div>

          {/* 5 Main Body Systems & Early Distress Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50 space-y-2 text-xs">
              <h4 className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <BookOpen size={15} className="text-[#087F68]" />
                {t("The 5 Main Body Systems to Understand", "জানার মতো ৫টি প্রধান দেহতন্ত্র")}
              </h4>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>{t("Cardiovascular:", "হৃদ ও রক্তসংবহন তন্ত্র:")}</b> {t("Heart & vessels delivering oxygenated blood to organs.", "হৃদপিণ্ড ও রক্তনালী যা অক্সিজেনযুক্ত রক্ত সরবরাহ করে।")}</li>
                <li>• <b>{t("Respiratory:", "শ্বসনতন্ত্র:")}</b> {t("Lungs & trachea providing life-giving gas exchange.", "ফুসফুস ও শ্বাসনালী যা অক্সিজেন ও কার্বন ডাই অক্সাইড বিনিময় করে।")}</li>
                <li>• <b>{t("Digestive:", "পরিপাকতন্ত্র:")}</b> {t("Stomach, intestines & liver absorbing nutrients & fluids.", "পাকস্থলী, অন্ত্র ও যকৃত যা পুষ্টি ও তরল শোষণ করে।")}</li>
                <li>• <b>{t("Nervous:", "স্নায়ুতন্ত্র:")}</b> {t("Brain, spinal cord & nerves controlling consciousness and autonomic functions.", "মস্তিষ্ক, সুষুম্নাকাণ্ড ও স্নায়ু যা চেতনা ও স্বয়ংক্রিয় কাজ নিয়ন্ত্রণ করে।")}</li>
                <li>• <b>{t("Musculoskeletal:", "পেশি ও কঙ্কালতন্ত্র:")}</b> {t("Skeleton & muscles providing posture, protection & mobility.", "হাড় ও পেশি যা দেহের গঠন, সুরক্ষা ও চলাচল নিশ্চিত করে।")}</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl border border-rose-100 bg-rose-50/40 space-y-2 text-xs">
              <h4 className="font-extrabold text-rose-900 flex items-center gap-1.5">
                <AlertTriangle size={15} className="text-rose-600" />
                {t("Early Signs of Physiological Distress (Act Fast!)", "শারীরিক সংকটের প্রাথমিক লক্ষণ (দ্রুত ব্যবস্থা নিন!)")}
              </h4>
              <ul className="space-y-1.5 text-rose-800">
                <li>• <b>{t("Difficulty breathing:", "শ্বাসকষ্ট:")}</b> {t("Inability to speak full sentences without gasping.", "হাঁপানো ছাড়া পূর্ণ বাক্য বলতে না পারা।")}</li>
                <li>• <b>{t("Sudden acute chest pain:", "হঠাৎ তীব্র বুকে ব্যথা:")}</b> {t("Tight pressure radiating to arm, neck or jaw.", "চাপ ধরা ব্যথা যা বাহু, ঘাড় বা চোয়ালে ছড়িয়ে পড়ে।")}</li>
                <li>• <b>{t("Acute confusion:", "তীব্র বিভ্রান্তি:")}</b> {t("Sudden disorientation, incoherent speech or dizziness.", "হঠাৎ দিকভ্রান্ত হওয়া, অসংলগ্ন কথা বা মাথা ঘোরা।")}</li>
                <li>• <b>{t("Loss of consciousness:", "জ্ঞান হারানো:")}</b> {t("Unresponsive to vocal calls or gentle shoulder taps.", "ডাকলে বা কাঁধে মৃদু স্পর্শে সাড়া না দেওয়া।")}</li>
              </ul>
            </div>
          </div>
        </section>

      {/* ======================================================== */}
      {/* 5. TOPIC 2: FIRST AID AND EMERGENCY RESPONSE             */}
      {/* ======================================================== */}
      <section className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#087F68] flex items-center justify-center font-bold">
              <ShieldAlert size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#087F68] uppercase tracking-wider">{t("Topic 2", "বিষয় ২")}</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                {t("First Aid Protocols & Emergency Response", "প্রাথমিক চিকিৎসা ও জরুরি সাড়া")}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Wounds & Severe Bleeding */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                {t("Severe Bleeding & Wound Management", "তীব্র রক্তপাত ও ক্ষত ব্যবস্থাপনা")}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isBn
                  ? <>জীবাণুমুক্ত গজ বা পরিষ্কার কাপড় দিয়ে ক্ষতস্থানে সরাসরি চাপ দিন এবং আক্রান্ত অঙ্গ হৃদপিণ্ডের চেয়ে উঁচুতে রাখুন। <b>রক্তে ভেজা ব্যান্ডেজ খুলবেন না</b>—বরং তার উপরে আরও কাপড় দিয়ে চাপ দিন।</>
                  : <>Apply direct, continuous firm pressure with sterile gauze or clean cloth. Elevate the wounded limb above the heart. <b>Never remove soaked bandages</b>—layer more cloth directly on top to preserve blood clotting.</>}
              </p>
            </div>

            {/* Choking (Heimlich Maneuver) */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                {t("Choking & Airway Blockage (Heimlich)", "শ্বাসরোধ ও শ্বাসনালী আটকে যাওয়া (Heimlich)")}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isBn
                  ? <>আক্রান্ত ব্যক্তি কথা বলতে বা কাশতে না পারলে: পেছনে দাঁড়িয়ে কাঁধের মাঝখানে <b>৫ বার জোরে চাপড়</b> দিন এবং এরপর নাভির ঠিক উপরে <b>৫ বার ভেতর-উপরের দিকে চাপ</b> দিন।</>
                  : <>If the victim cannot speak or cough: Stand behind them, give <b>5 firm back blows</b> between shoulder blades, followed by <b>5 inward-upward abdominal thrusts</b> just above the navel until the object dislodges.</>}
              </p>
            </div>

            {/* Burns & Scalds */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <Flame size={15} className="text-orange-500" />
                {t("Burns & Scalds (Water, Not Ice!)", "আগুনে বা গরম পানিতে পোড়া (বরফ নয়, পানি!)")}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isBn
                  ? <>তাৎক্ষণিকভাবে <b>১৫–২০ মিনিট স্বাভাবিক ঠান্ডা প্রবহমান পানিতে</b> ধুয়ে নিন। <b>কখনোই</b> বরফ, মাখন, তেল বা টুথপেস্ট লাগাবেন না—এগুলো তাপ আটকে রেখে ক্ষত বাড়ায়।</>
                  : <>Immediately cool under <b>cool, gentle running tap water for 15–20 minutes</b>. <b>Never</b> apply ice, butter, oil, or toothpaste (they trap heat and destroy deeper dermis layers). Cover loosely with clean non-stick film.</>}
              </p>
            </div>

            {/* Fractures & Sprains (R.I.C.E.) */}
            <div className="p-4 rounded-2xl border border-gray-200 hover:border-[#087F68] transition bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                {t("Fractures, Sprains & Dislocations (R.I.C.E.)", "হাড় ভাঙা, মচকে যাওয়া (R.I.C.E.)")}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isBn
                  ? <><b>Rest, Ice, Compression, Elevation</b> পদ্ধতি অনুসরণ করুন। আহত হাড় বা অস্থিসন্ধি যে অবস্থায় আছে সেভাবেই স্থির রাখুন; নিজে থেকে বসানোর চেষ্টা করবেন না।</>
                  : <>Follow <b>Rest, Ice, Compression, Elevation</b>. Immobilize the injured bone or joint in the exact position found. Never attempt to push a protruding bone back into place.</>}
              </p>
            </div>
          </div>

          {/* Emergency Calling Framework */}
          <div className="p-4 rounded-2xl bg-[#F5FAF8] border border-[#dff5ee] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-extrabold text-[#172D2A] text-sm flex items-center gap-2">
                <PhoneCall size={16} className="text-[#087F68]" />
                {t("Calling Bangladesh Emergency Hotline (999)", "বাংলাদেশ জরুরি হটলাইন (৯৯৯)-এ কল করার নিয়ম")}
              </h4>
              <p className="text-xs text-gray-600">
                {isBn
                  ? <>কল করার পর ক্রমানুসারে জানান: <b>১) সঠিক ঠিকানা/এলাকা</b>, <b>২) রোগীর সংখ্যা</b>, <b>৩) জ্ঞান/শ্বাস-প্রশ্বাসের অবস্থা</b>, <b>৪) রক্তপাত বা আঘাতের ধরন</b>।</>
                  : <>When calling dispatch, provide in order: <b>1) Exact landmark/area</b>, <b>2) Number of victims</b>, <b>3) Conscious/breathing status</b>, <b>4) Any active bleeding or trauma</b>.</>}
              </p>
            </div>
            <a
              href="tel:999"
              className="px-4 py-2.5 rounded-xl bg-[#087F68] text-white font-bold text-xs hover:bg-[#066553] transition whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <PhoneCall size={14} /> {t("Call 999 Hotline", "৯৯৯ হটলাইনে কল করুন")}
            </a>
          </div>
        </section>

      {/* ======================================================== */}
      {/* 6. TOPIC 3: COMMON DISEASES AND WARNING SIGNS           */}
      {/* ======================================================== */}
      <section id="diseases-section" className="scroll-mt-6 bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <AlertTriangle size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">{t("Topic 3", "বিষয় ৩")}</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                {t("Common Diseases and Critical Warning Signs", "সাধারণ রোগ ও জরুরি সতর্কতা সংকেত")}
              </h2>
            </div>
          </div>

          {/* Stroke F.A.S.T. Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-amber-900 text-sm flex items-center gap-2">
                <Brain size={18} className="text-amber-700" />
                {t("Stroke Recognition — Remember F.A.S.T. (Every Minute Counts!)", "স্ট্রোক শনাক্তকরণ — মনে রাখুন F.A.S.T. (প্রতিটি মিনিট গুরুত্বপূর্ণ!)")}
              </h3>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900">{t("Critical", "অতি জরুরি")}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">F</span> - <b>{t("Face Drooping", "মুখ বেঁকে যাওয়া")}</b>
                <p className="text-gray-500 text-[11px] mt-0.5">{t("Ask the person to smile. Is one side of their face drooping or numb?", "ব্যক্তিকে হাসতে বলুন। মুখের এক পাশ কি ঝুলে বা অবশ হয়ে আছে?")}</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">A</span> - <b>{t("Arm Weakness", "হাত দুর্বল হয়ে যাওয়া")}</b>
                <p className="text-gray-500 text-[11px] mt-0.5">{t("Ask them to raise both arms. Does one arm drift downward?", "দুটি হাত উপরে তুলতে বলুন। একটি হাত কি নিচে নেমে যাচ্ছে?")}</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">S</span> - <b>{t("Speech Difficulty", "কথা বলতে অসুবিধা")}</b>
                <p className="text-gray-500 text-[11px] mt-0.5">{t("Is speech slurred or strange? Can they repeat a simple sentence?", "কথা কি জড়িয়ে যাচ্ছে? তিনি কি একটি সহজ বাক্য ঠিকমতো বলতে পারছেন?")}</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-100">
                <span className="font-black text-amber-700 text-base">T</span> - <b>{t("Time to Call 999", "৯৯৯-এ কল করার সময়")}</b>
                <p className="text-gray-500 text-[11px] mt-0.5">{t("If you see any of these signs, call emergency medical help immediately.", "এগুলোর কোনোটি দেখলে দেরি না করে দ্রুত জরুরি চিকিৎসা সহায়তা নিন।")}</p>
              </div>
            </div>
          </div>

          {/* Diabetes: Hypo vs Hyperglycemia Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-900 text-sm">{t("Hypoglycemia (Low Blood Sugar)", "হাইপোগ্লাইসেমিয়া (রক্তে সুগার কমে যাওয়া)")}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-200 text-rose-800">{t("URGENT", "জরুরি")}</span>
              </div>
              <p className="text-rose-800">
                <b>{t("Symptoms:", "লক্ষণ:")}</b> {t("Cold clammy sweat, trembling, shakiness, sudden confusion, rapid heartbeat, dizziness.", "ঠান্ডা ঘাম, হাত-পা কাঁপা, হঠাৎ বিভ্রান্তি, দ্রুত হৃদস্পন্দন ও মাথা ঘোরা।")}
              </p>
              <div className="p-2.5 rounded-xl bg-white border border-rose-100 text-gray-700">
                <b>{t("Immediate Action (Rule of 15):", "তাৎক্ষণিক করণীয় (১৫-এর নিয়ম):")}</b> {t("Consume 15 grams of fast-acting sugar (half glass of sweet juice, 3 glucose tablets, or 1 tablespoon honey). Recheck after 15 min.", "১৫ গ্রাম দ্রুত-শোষণযোগ্য চিনি (আধা গ্লাস মিষ্টি জুস, ৩টি গ্লুকোজ ট্যাবলেট বা ১ টেবিল চামচ মধু) খান এবং ১৫ মিনিট পর আবার মাপুন।")}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-900 text-sm">{t("Hyperglycemia (High Blood Sugar)", "হাইপারগ্লাইসেমিয়া (রক্তে সুগার বেড়ে যাওয়া)")}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-800">{t("MONITOR", "পর্যবেক্ষণ")}</span>
              </div>
              <p className="text-amber-800">
                <b>{t("Symptoms:", "লক্ষণ:")}</b> {t("Extreme persistent thirst, frequent urination, dry mouth, blurred vision, fruity breath odor, fatigue.", "অতিরিক্ত তৃষ্ণা, ঘন ঘন প্রস্রাব, মুখ শুকিয়ে যাওয়া, ঝাপসা দেখা ও ক্লান্তি।")}
              </p>
              <div className="p-2.5 rounded-xl bg-white border border-amber-100 text-gray-700">
                <b>{t("Action:", "করণীয়:")}</b> {t("Drink plenty of water (no sugar), take prescribed insulin/medication as directed by physician, monitor ketones.", "চিনি ছাড়া প্রচুর পানি পান করুন, চিকিৎসকের নির্দেশমতো Insulin/ওষুধ নিন।")}
              </div>
            </div>
          </div>

          {/* Hypertension & Heart Attack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-1.5">
              <h4 className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <Activity size={15} className="text-[#087F68]" />
                {t("Hypertension: The Silent Killer", "উচ্চ রক্তচাপ: নীরব ঘাতক")}
              </h4>
              <p className="text-gray-600">
                {t("Persistent high blood pressure rarely presents outward symptoms until damage has occurred. Regular at-home digital BP checks are mandatory for adults over 30.", "দীর্ঘমেয়াদী উচ্চ রক্তচাপ বড় ক্ষতি না হওয়া পর্যন্ত সাধারণত কোনো লক্ষণ দেখায় না। ৩০ বছরের বেশি বয়সীদের নিয়মিত ডিজিটাল BP পরীক্ষা করা জরুরি।")}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-1.5">
              <h4 className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <HeartPulse size={15} className="text-rose-600" />
                {t("Heart Attack Warning Signs", "হার্ট অ্যাটাকের সতর্কতা সংকেত")}
              </h4>
              <p className="text-gray-600">
                {t("Heavy central chest squeezing lasting >5 mins, pain radiating to left shoulder, back or teeth, accompanied by cold sweats and nausea.", "বুকের মাঝখানে ৫ মিনিটের বেশি ভারী চাপ ধরা ব্যথা যা বাম কাঁধ, পিঠ বা চোয়ালে ছড়িয়ে পড়ে এবং ঠান্ডা ঘাম ও বমি ভাব থাকে।")}
              </p>
            </div>
          </div>
        </section>

      {/* ======================================================== */}
      {/* 7. TOPIC 4: MEDICATION SAFETY AND MISUSE AWARENESS       */}
      {/* ======================================================== */}
      <section id="medication-section" className="scroll-mt-6 bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
              <Pill size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">{t("Topic 4", "বিষয় ৪")}</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                {t("Medication Safety & Misuse Prevention", "ওষুধের নিরাপত্তা ও অপব্যবহার প্রতিরোধ")}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Antibiotic Misuse */}
            <div className="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2">
              <div className="flex items-center gap-1.5 font-extrabold text-purple-900 text-sm">
                <AlertTriangle size={16} className="text-purple-700" />
                {t("Antibiotic Resistance", "অ্যান্টিবায়োটিক রেজিস্ট্যান্স")}
              </div>
              <p className="text-purple-800 leading-relaxed">
                {isBn
                  ? <>অ্যান্টিবায়োটিক <b>শুধুমাত্র ব্যাকটেরিয়া ধ্বংস করে</b>, ভাইরাসজনিত সর্দি-কাশি নয়। সম্পূর্ণ সুস্থ মনে হলেও কোর্স শেষ করার আগে ওষুধ বন্ধ করবেন না।</>
                  : <>Antibiotics <b>only kill bacteria</b>, never viral colds or flu. Never stop treatment early even if you feel 100% healed—stopping early breeds antibiotic-resistant superbugs that medications can no longer cure.</>}
              </p>
            </div>

            {/* Paracetamol / OTC Limits */}
            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2">
              <div className="flex items-center gap-1.5 font-extrabold text-[#087F68] text-sm">
                <ShieldCheck size={16} />
                {t("Paracetamol / Napa Safety", "Paracetamol / Napa নিরাপত্তা")}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {isBn
                  ? <>প্রাপ্তবয়স্কদের জন্য ২৪ ঘণ্টায় <b>4,000 mg (৮টি 500mg ট্যাবলেট)-এর বেশি</b> সেবন করবেন না। অতিরিক্ত মাত্রা লিভারের গুরুতর ক্ষতি করতে পারে।</>
                  : <>Never exceed <b>4,000 mg (8 x 500mg tablets) in 24 hours</b> for an adult. Exceeding this limit causes acute, irreversible liver failure. Avoid combining multi-symptom cold syrups that also contain hidden acetaminophen.</>}
              </p>
            </div>

            {/* Drug Interactions & Storage */}
            <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-2">
              <div className="flex items-center gap-1.5 font-extrabold text-amber-900 text-sm">
                <Droplets size={16} className="text-amber-700" />
                {t("Storage & Interactions", "সংরক্ষণ ও সতর্কতা")}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {t("Never store medicines in humid bathrooms or near kitchen stoves; moisture degrades active chemicals. Keep medicines strictly locked away from children in original blister packaging.", "স্যাতসেঁতে বাথরুম বা চুলার পাশে ওষুধ রাখবেন না; আর্দ্রতা ওষুধের কার্যকারিতা নষ্ট করে। শিশুদের নাগালের বাইরে মূল প্যাকেটে সংরক্ষণ করুন।")}
              </p>
            </div>
          </div>
        </section>

      {/* ======================================================== */}
      {/* 8. TOPICS 5, 6 & 7: LIFESTYLE, MENTAL HEALTH & PREVENTION */}
      {/* ======================================================== */}
      <section className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold">
              <Utensils size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#087F68] uppercase tracking-wider">{t("Topics 5, 6 & 7", "বিষয় ৫, ৬ ও ৭")}</span>
              <h2 className="text-xl font-extrabold text-[#172D2A]">
                {t("Nutrition, Mental Health & Preventive Wellness", "পুষ্টি, মানসিক স্বাস্থ্য ও প্রতিরোধমূলক যত্ন")}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            {/* Topic 5: Nutrition */}
            <div id="lifestyle-section" className="scroll-mt-6 space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                <Utensils size={16} className="text-[#087F68]" />
                {t("5. Nutrition & Lifestyle", "৫. পুষ্টি ও জীবনধারা")}
              </div>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>{t("Hydration:", "পানি পান:")}</b> {t("2–3 liters daily. Check urine color—pale straw indicates adequate fluid balance.", "দৈনিক ২–৩ লিটার পানি পান করুন। হালকা রঙের প্রস্রাব পর্যাপ্ত আর্দ্রতার লক্ষণ।")}</li>
                <li>• <b>{t("Balanced Plate:", "সুষম খাবার:")}</b> {t("50% fiber/greens, 25% lean protein, 25% whole grains.", "৫০% শাকসবজি/আঁশ, ২৫% প্রোটিন, ২৫% শস্যদানা।")}</li>
                <li>• <b>{t("Salt & Sugar:", "লবণ ও চিনি:")}</b> {t("Excessive sodium drives silent arterial stiffening and stroke risk.", "অতিরিক্ত লবণ রক্তনালী শক্ত করে এবং স্ট্রোকের ঝুঁকি বাড়ায়।")}</li>
                <li>• <b>{t("Sleep:", "ঘুম:")}</b> {t("7–9 hours of non-negotiable nocturnal rest for neuro-repair.", "শারীরিক ও স্নায়বিক সুস্থতার জন্য রাতে ৭–৯ ঘণ্টা ঘুম জরুরি।")}</li>
              </ul>
            </div>

            {/* Topic 6: Mental Health */}
            <div id="mental-section" className="scroll-mt-6 space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                <Brain size={16} className="text-purple-600" />
                {t("6. Mental Health Awareness", "৬. মানসিক স্বাস্থ্য সচেতনতা")}
              </div>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>{t("Chronic Anxiety:", "দীর্ঘস্থায়ী উদ্বেগ:")}</b> {t("Persistent dread, racing thoughts, muscle tension & insomnia.", "অতিরিক্ত দুশ্চিন্তা, অস্থিরতা, পেশির টান ও অনিদ্রা।")}</li>
                <li>• <b>{t("Depression Red Flags:", "বিষণ্ণতার লক্ষণ:")}</b> {t("Loss of interest in hobbies lasting >2 weeks, chronic fatigue.", "২ সপ্তাহের বেশি সময় ধরে কাজে অনীহা ও দীর্ঘস্থায়ী ক্লান্তি।")}</li>
                <li>• <b>{t("Grounding Trick:", "শ্বাস-প্রশ্বাস কৌশল:")}</b> {t("Practice 4-7-8 rhythmic breathing (inhale 4s, hold 7s, exhale 8s).", "৪-৭-৮ শ্বাস-প্রশ্বাস অনুশীলন করুন (৪ সেকেন্ড শ্বাস নিন, ৭ সেকেন্ড ধরে রাখুন, ৮ সেকেন্ডে ছাড়ুন)।")}</li>
                <li>• <b>{t("Zero Stigma:", "সংকোচ নয়:")}</b> {t("Seeking mental counseling is as natural as treating a physical injury.", "মানসিক পরামর্শ নেওয়া শারীরিক চিকিৎসার মতোই স্বাভাবিক।")}</li>
              </ul>
            </div>

            {/* Topic 7: Preventive Measures */}
            <div id="prevention-section" className="scroll-mt-6 space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                <ShieldCheck size={16} className="text-emerald-600" />
                {t("7. Preventive Health Measures", "৭. প্রতিরোধমূলক স্বাস্থ্যবিধি")}
              </div>
              <ul className="space-y-1.5 text-gray-600">
                <li>• <b>{t("Annual Checkups:", "বার্ষিক পরীক্ষা:")}</b> {t("Fasting blood glucose, lipid profile, CBC and dental cleaning.", "রক্তের শর্করা, Lipid Profile, CBC এবং নিয়মিত ডেন্টাল পরীক্ষা।")}</li>
                <li>• <b>{t("Vaccines:", "টিকা:")}</b> {t("Up-to-date Tetanus (every 10 yrs), Hepatitis B, and seasonal boosters.", "নিয়মিত Tetanus (১০ বছর পরপর), Hepatitis B ও মৌসুমি টিকা।")}</li>
                <li>• <b>{t("Food Hygiene:", "খাদ্য সুরক্ষা:")}</b> {t("The 2-hour cooked food refrigeration rule to prevent bacterial toxins.", "ব্যাকটেরিয়া রোধে রান্না করা খাবার ২ ঘণ্টার মধ্যে ফ্রিজে সংরক্ষণ করুন।")}</li>
                <li>• <b>{t("Ergonomics:", "সঠিক ভঙ্গি:")}</b> {t("Maintain neutral spine & 90-degree elbow posture during desk work.", "ডেস্কে কাজের সময় মেরুদণ্ড সোজা ও কনুই ৯০ ডিগ্রি কোণে রাখুন।")}</li>
              </ul>
            </div>
          </div>
        </section>

      {/* ======================================================== */}
      {/* 9. CRITICAL MEDICAL MYTHS VS FACTS ACCORDION              */}
      {/* ======================================================== */}
      <section className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2.5">
          <Sparkles size={20} className="text-[#087F68]" />
          <h3 className="text-lg font-extrabold text-[#172D2A]">
            {t("Critical Medical Myths vs. Life-Saving Facts", "প্রচলিত ভুল ধারণা বনাম জীবনরক্ষাকারী তথ্য")}
          </h3>
        </div>

        <div className="space-y-3 text-xs">
          {/* Nosebleed */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden transition">
            <button
              onClick={() => toggleSection("nosebleed")}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              <span>{t("Nosebleed: Should you tilt your head back?", "নাক দিয়ে রক্ত পড়া: মাথা কি পেছনে হেলানো উচিত?")}</span>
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
                  <p className="text-rose-600 font-semibold">{t("❌ MYTH: Tilting your head back stops the bleeding.", "❌ ভুল ধারণা: মাথা পেছনে হেলালে রক্ত পড়া বন্ধ হয়।")}</p>
                  <p className="text-emerald-800 font-semibold">{t("✅ FACT: Lean FORWARD and pinch the soft part of the nostrils for 10 full minutes.", "✅ সঠিক তথ্য: সামনের দিকে ঝুঁকে নাকের নরম অংশ ১০ মিনিট চেপে ধরে রাখুন।")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Tilting back causes blood to run down the throat into the stomach and airway, triggering vomiting or choking.", "মাথা পেছনে হেলালে রক্ত গলায় নেমে বমি বা শ্বাসরোধের ঝুঁকি তৈরি করে।")}</p>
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
              <span>{t("Seizures / Epilepsy: Should you put something in their mouth?", "খিঁচুনি / মৃগী রোগ: মুখে কি কিছু দেওয়া উচিত?")}</span>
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
                  <p className="text-rose-600 font-semibold">{t("❌ MYTH: Insert a spoon, wallet or finger so they don't swallow their tongue.", "❌ ভুল ধারণা: জিহ্বা কামড়ানো আটকাতে মুখে চামচ বা আঙুল দিন।")}</p>
                  <p className="text-emerald-800 font-semibold">{t("✅ FACT: NEVER put anything into the mouth. It breaks teeth or obstructs the airway.", "✅ সঠিক তথ্য: কখনোই মুখে কিছু দেবেন না। এতে দাঁত ভাঙতে পারে বা শ্বাসনালী বন্ধ হতে পারে।")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Clear hard objects away, gently roll them onto their side into the recovery position, and time the seizure.", "আশেপাশের শক্ত জিনিস সরিয়ে ব্যক্তিকে একপাশে কাত করে শুইয়ে দিন এবং সময় লক্ষ্য করুন।")}</p>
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
              <span>{t("Thermal Burns: Does butter or toothpaste heal burns faster?", "পোড়া ক্ষত: টুথপেস্ট বা মাখন কি দ্রুত সারায়?")}</span>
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
                  <p className="text-rose-600 font-semibold">{t("❌ MYTH: Putting toothpaste, butter, or raw eggs relieves burns.", "❌ ভুল ধারণা: টুথপেস্ট, মাখন বা কাঁচা ডিম দিলে পোড়া জ্বালা কমে।")}</p>
                  <p className="text-emerald-800 font-semibold">{t("✅ FACT: Use room-temperature running water for 15–20 minutes only.", "✅ সঠিক তথ্য: শুধুমাত্র স্বাভাবিক তাপমাত্রার প্রবহমান পানিতে ১৫–২০ মিনিট ধুয়ে নিন।")}</p>
                  <p className="text-gray-500 text-[11px]">{t("Home remedies trap thermal heat beneath the skin, increasing scarring and breeding bacterial infections.", "ঘরোয়া উপাদান ত্বকের নিচে তাপ আটকে রাখে এবং সংক্রমণের ঝুঁকি বাড়ায়।")}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 10. CONCLUSION & ACTION BANNER                            */}
      {/* ======================================================== */}
      <section className="bg-gradient-to-r from-[#F5FAF8] to-[#E5F5EF] border border-[#dff5ee] rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h3 className="font-extrabold text-[#172D2A] text-lg sm:text-xl">
            {t("Medical Literacy is a Foundation for Survival", "স্বাস্থ্য সচেতনতা নিরাপদ জীবনের ভিত্তি")}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
            {t(
              '"Medical literacy is not limited to professionals; it\'s a foundation for survival, awareness, and responsible citizenship. When ordinary people understand essential health principles, societies become healthier, more resilient, and less dependent on emergency interventions."',
              '"চিকিৎসা জ্ঞান শুধুমাত্র চিকিৎসকদের জন্য নয়; এটি জীবনরক্ষা, সচেতনতা ও দায়িত্বশীল নাগরিকত্বের ভিত্তি। সাধারণ মানুষ মৌলিক স্বাস্থ্যবিধি জানলে সমাজ আরও সুস্থ ও নিরাপদ হয়ে ওঠে।"'
            )}
          </p>
        </div>

        <Link
          to="/patient/emergency"
          className="px-6 py-3.5 rounded-2xl bg-[#087F68] hover:bg-[#066553] text-white font-bold text-xs transition shadow-xs flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <span>{t("Open Emergency Response", "জরুরি সেবা খুলুন")}</span>
          <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}
