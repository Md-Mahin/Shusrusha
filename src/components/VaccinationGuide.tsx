import { useState } from "react";
import {
  Syringe,
  Baby,
  ShieldAlert,
  AlertTriangle,
  Clock,
  Calendar,
  CheckCircle2,
  Droplets,
  AlertOctagon,
  Info,
  Thermometer,
  ChevronRight,
  ShieldCheck,
  HeartPulse
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface DailyVaccine {
  id: string;
  name: string;
  code: string;
  urgency: string;
  badgeColor: string;
  scenarios: string[];
  actionWindow: string;
  protocol: string;
  dangerIfIgnored: string;
  boosterSchedule: string;
}

const DAILY_VACCINES: DailyVaccine[] = [
  {
    id: "tetanus",
    name: "Tetanus (Lockjaw)",
    code: "TT / Td / Tdap",
    urgency: "Emergency Action: Within 48 Hours",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    scenarios: [
      "Stepping on a rusty nail or dirty metal object",
      "Deep lacerations, road scrape accidents (abrasions with dirt/gravel)",
      "Animal scratches, burns, or contaminated puncture wounds"
    ],
    actionWindow: "Within 48 hours of injury (ideally within 24 hours)",
    protocol:
      "Wash wound thoroughly with soap and running water. If last booster was >5 years ago (or status unknown), take 1 dose of TT / Td (0.5 ml IM). If wound is deep/dirty and patient is unimmunized, Tetanus Immunoglobulin (TIG 250–500 IU) is also required.",
    dangerIfIgnored:
      "Clostridium tetani produces tetanospasmin, a potent neurotoxin causing severe, agonizing muscle spasms, lockjaw, and respiratory failure with high mortality.",
    boosterSchedule: "Routine booster every 5–10 years for all adults."
  },
  {
    id: "rabies",
    name: "Rabies Post-Exposure Prophylaxis (PEP)",
    code: "ARV + RIG",
    urgency: "Critical Emergency: 100% Fatal If Ignored",
    badgeColor: "bg-red-50 text-red-700 border-red-200",
    scenarios: [
      "Bite, scratch, or tooth scrape from dog, stray cat, monkey, or bat",
      "Saliva / licking over broken skin, abrasions, or mucous membranes",
      "Handling potentially rabid carcasses"
    ],
    actionWindow: "Immediate Day-0 intervention (never delay)",
    protocol:
      "STEP 1: IMMEDIATELY wash wound under vigorous running tap water with regular soap for 15 CONTINUOUS MINUTES. Never suture immediately. STEP 2: Receive 5-dose Anti-Rabies Vaccine (ARV) on Days 0, 3, 7, 14, and 28 (0.5 ml IM in deltoid; never gluteal). STEP 3: Category III bites (bleeding) require Rabies Immunoglobulin (RIG) infiltrated around the wound on Day 0.",
    dangerIfIgnored:
      "Rabies virus travels along peripheral nerves to the brain. Once clinical signs (hydrophobia, hallucinations, spasms) emerge, rabies is 100% fatal. Immediate PEP is non-negotiable.",
    boosterSchedule: "Pre-exposure vaccination (3 doses) recommended for veterinarians, animal handlers, and wildlife travelers."
  },
  {
    id: "covid",
    name: "COVID-19 (Updated Formulations)",
    code: "mRNA / Subunit / Vector",
    urgency: "Annual / High-Risk Protective Shot",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    scenarios: [
      "Crowded indoor public transport, markets, air travel",
      "Elderly family members (60+) and individuals with diabetes, hypertension, or asthma",
      "Seasonal winter respiratory surges"
    ],
    actionWindow: "Annual booster prior to peak winter season",
    protocol:
      "Single updated variant booster dose (0.3–0.5 ml IM). Safe to administer concurrently with seasonal influenza vaccine in opposite arm.",
    dangerIfIgnored:
      "Unvaccinated individuals face heightened risks of severe viral pneumonia, systemic hypoxia, ICU hospitalization, and post-viral pulmonary fibrosis.",
    boosterSchedule: "Annually for adults 50+, immunocompromised patients, and frontline healthcare workers."
  },
  {
    id: "diphtheria",
    name: "Diphtheria (Airway Membrane)",
    code: "Td / DTP Booster",
    urgency: "Respiratory Droplet Defense",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    scenarios: [
      "Respiratory droplet spread in schools, crowded households, dormitories",
      "Coughing, sore throat, or close contact with suspected carriers",
      "Travel to endemic areas with low childhood vaccine coverage"
    ],
    actionWindow: "Preventive routine booster every 10 years",
    protocol:
      "Administered as combined Td (Tetanus + reduced Diphtheria toxoid) 0.5 ml IM in the deltoid muscle.",
    dangerIfIgnored:
      "Corynebacterium diphtheriae forms a thick, leathery grayish pseudomembrane over tonsils and throat, obstructing the trachea and releasing cardiotoxins that cause lethal heart block.",
    boosterSchedule: "Td booster every 10 years throughout adulthood."
  },
  {
    id: "flu",
    name: "Seasonal Influenza (Flu Shot)",
    code: "Quadrivalent Inactivated",
    urgency: "Annual Preventive Shot",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    scenarios: [
      "Seasonal monsoon or onset of winter weather changes",
      "Young infants (6+ months), pregnant women, seniors over 60",
      "Patients with chronic asthma, COPD, or chronic heart disease"
    ],
    actionWindow: "Once yearly (September–November recommended)",
    protocol:
      "Single 0.5 ml IM injection in the upper arm. Reformulated annually based on global WHO influenza surveillance strains.",
    dangerIfIgnored:
      "Severe secondary bacterial pneumonia, acute bronchitis, respiratory distress, and high fever requiring hospitalization.",
    boosterSchedule: "1 dose every single year due to rapid viral antigenic drift."
  },
  {
    id: "hepb",
    name: "Hepatitis B",
    code: "Recombinant HepB",
    urgency: "Bloodborne & Organ Protection",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    scenarios: [
      "Accidental needle-stick injuries, dental visits, surgical procedures",
      "Barbershop razor blade cuts, ear piercings, tattoos",
      "Close personal or household contact with chronic Hepatitis B carriers"
    ],
    actionWindow: "Post-exposure PEP within 24 hours (HBIG + Vaccine)",
    protocol:
      "Standard 3-dose primary immunization series: Day 0, Month 1, and Month 6 (1.0 ml IM for adults, 0.5 ml IM for infants).",
    dangerIfIgnored:
      "Chronic active hepatitis leading to irreversible liver cirrhosis, liver failure, and hepatocellular carcinoma (liver cancer).",
    boosterSchedule: "Usually gives lifelong immune memory after complete 3-dose series."
  }
];

interface BabyVaccine {
  age: string;
  ageLabel: string;
  vaccines: {
    name: string;
    dosage: string;
    route: string;
    site: string;
    protectsAgainst: string;
    badgeColor: string;
  }[];
  keyCareTip: string;
}

const BABY_VACCINES: BabyVaccine[] = [
  {
    age: "birth",
    ageLabel: "At Birth (Day 0 – 24 Hours)",
    vaccines: [
      {
        name: "BCG (Tuberculosis)",
        dosage: "0.05 ml",
        route: "Intradermal (ID)",
        site: "Left Upper Arm",
        protectsAgainst: "Severe childhood TB & TB Meningitis. Normal papule forms at 2–3 weeks, leaving a lifelong scar.",
        badgeColor: "bg-emerald-600 text-white"
      },
      {
        name: "OPV-0 (Oral Polio)",
        dosage: "2 Oral Drops",
        route: "Oral (PO)",
        site: "Mouth",
        protectsAgainst: "Initial mucosal intestinal barrier against Poliovirus paralysis.",
        badgeColor: "bg-blue-600 text-white"
      },
      {
        name: "Hepatitis B (Birth Dose)",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Anterolateral Outer Thigh",
        protectsAgainst: "Prevents vertical transmission from mother to newborn within first 24 hours.",
        badgeColor: "bg-purple-600 text-white"
      }
    ],
    keyCareTip: "Do not apply antiseptic, alcohol, or band-aid over the BCG injection site. Allow the natural nodule to heal."
  },
  {
    age: "6weeks",
    ageLabel: "6 Weeks (1.5 Months)",
    vaccines: [
      {
        name: "Pentavalent-1 (DTP + HepB + Hib)",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Left Outer Thigh",
        protectsAgainst: "5-in-1 combo: Diphtheria, Pertussis (Whooping cough), Tetanus, Hepatitis B, and Hib Meningitis/Pneumonia.",
        badgeColor: "bg-rose-600 text-white"
      },
      {
        name: "PCV-1 (Pneumococcal)",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Right Outer Thigh",
        protectsAgainst: "Streptococcus pneumoniae causing acute bacteremia, infant pneumonia, and middle ear infections.",
        badgeColor: "bg-indigo-600 text-white"
      },
      {
        name: "OPV-1",
        dosage: "2 Oral Drops",
        route: "Oral (PO)",
        site: "Mouth",
        protectsAgainst: "Poliomyelitis limb paralysis.",
        badgeColor: "bg-blue-600 text-white"
      },
      {
        name: "Rotavirus-1",
        dosage: "1.5–2.0 ml",
        route: "Oral Drops",
        site: "Mouth",
        protectsAgainst: "Severe dehydrating rotaviral infant diarrhea.",
        badgeColor: "bg-amber-600 text-white"
      }
    ],
    keyCareTip: "Baby may experience mild fever and fussiness for 24–48 hours. Offer frequent breastfeeding."
  },
  {
    age: "10weeks",
    ageLabel: "10 Weeks (2.5 Months)",
    vaccines: [
      {
        name: "Pentavalent-2",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Left Outer Thigh",
        protectsAgainst: "Second booster for DTP, Hepatitis B, and Haemophilus influenzae b.",
        badgeColor: "bg-rose-600 text-white"
      },
      {
        name: "PCV-2",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Right Outer Thigh",
        protectsAgainst: "Pneumococcal pneumonia booster.",
        badgeColor: "bg-indigo-600 text-white"
      },
      {
        name: "OPV-2",
        dosage: "2 Oral Drops",
        route: "Oral (PO)",
        site: "Mouth",
        protectsAgainst: "Polio immune reinforcement.",
        badgeColor: "bg-blue-600 text-white"
      },
      {
        name: "Rotavirus-2",
        dosage: "1.5–2.0 ml",
        route: "Oral Drops",
        site: "Mouth",
        protectsAgainst: "Rotavirus diarrhea booster.",
        badgeColor: "bg-amber-600 text-white"
      }
    ],
    keyCareTip: "Apply a cool damp washcloth gently to thigh if injection site is tender. Never apply ice directly."
  },
  {
    age: "14weeks",
    ageLabel: "14 Weeks (3.5 Months)",
    vaccines: [
      {
        name: "Pentavalent-3",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Left Outer Thigh",
        protectsAgainst: "Final primary dose completing foundational DTP, HepB, and Hib immunity.",
        badgeColor: "bg-rose-600 text-white"
      },
      {
        name: "PCV-3",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Right Outer Thigh",
        protectsAgainst: "Final primary pneumococcal conjugate protection.",
        badgeColor: "bg-indigo-600 text-white"
      },
      {
        name: "OPV-3",
        dosage: "2 Oral Drops",
        route: "Oral (PO)",
        site: "Mouth",
        protectsAgainst: "Oral polio booster.",
        badgeColor: "bg-blue-600 text-white"
      },
      {
        name: "IPV (Inactivated Polio)",
        dosage: "0.1 ml ID / 0.5 ml IM",
        route: "Intradermal / IM",
        site: "Right Upper Arm / Thigh",
        protectsAgainst: "Systemic injectable polio protection that prevents vaccine-associated paralysis.",
        badgeColor: "bg-teal-600 text-white"
      }
    ],
    keyCareTip: "Completes primary 3-dose infant immunization series against 8 lethal childhood pathogens."
  },
  {
    age: "9months",
    ageLabel: "9 Months",
    vaccines: [
      {
        name: "MR-1 (Measles & Rubella)",
        dosage: "0.5 ml",
        route: "Subcutaneous (SC)",
        site: "Right Upper Arm",
        protectsAgainst: "Measles (deadly pneumonia, brain swelling) and Congenital Rubella Syndrome.",
        badgeColor: "bg-red-600 text-white"
      },
      {
        name: "Vitamin A Supplement",
        dosage: "100,000 IU (1 Blue Capsule)",
        route: "Oral",
        site: "Mouth",
        protectsAgainst: "Protects eyesight (prevents night blindness & xerophthalmia) and strengthens mucous membranes.",
        badgeColor: "bg-yellow-600 text-white"
      }
    ],
    keyCareTip: "Mild fever or light rash may occur 5–10 days after measles vaccine; this is a harmless delayed immune reaction."
  },
  {
    age: "15months",
    ageLabel: "15 Months",
    vaccines: [
      {
        name: "MR-2 (Measles & Rubella Booster)",
        dosage: "0.5 ml",
        route: "Subcutaneous (SC)",
        site: "Right Upper Arm",
        protectsAgainst: "Ensures >97% lifelong immunity against measles outbreaks.",
        badgeColor: "bg-red-600 text-white"
      },
      {
        name: "PCV Booster",
        dosage: "0.5 ml",
        route: "Intramuscular (IM)",
        site: "Outer Thigh / Arm",
        protectsAgainst: "Strengthens long-term protection against severe childhood pneumonias.",
        badgeColor: "bg-indigo-600 text-white"
      }
    ],
    keyCareTip: "Keep baby's vaccination card permanently in your health records; required for school admissions."
  }
];

export default function VaccinationGuide() {
  const { t, isBn } = useLanguage();
  const [activeTab, setActiveTab] = useState<"daily" | "baby" | "care">("daily");
  const [selectedDailyId, setSelectedDailyId] = useState<string>("tetanus");
  const [selectedBabyAge, setSelectedBabyAge] = useState<string>("birth");

  const currentDaily = DAILY_VACCINES.find((v) => v.id === selectedDailyId) || DAILY_VACCINES[0];
  const currentBaby = BABY_VACCINES.find((b) => b.age === selectedBabyAge) || BABY_VACCINES[0];

  return (
    <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
      {/* ---------------------------------------------------- */}
      {/* 1. SECTION HEADER                                    */}
      {/* ---------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#087F68] flex items-center justify-center font-bold shadow-xs">
            <Syringe size={22} />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DFF5EE] text-[#087F68] text-[11px] font-bold">
              <ShieldCheck size={13} />
              <span>{t("Immunization & Emergency Defense", "টিকাদান ও জরুরি সুরক্ষা")}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#172D2A] tracking-tight">
              {t("Vaccination Guide: Daily Hazards & Baby Dosages", "টিকাদান গাইড: দৈনিক ঝুঁকি ও শিশুর ডোজ")}
            </h2>
          </div>
        </div>

        {/* Sub-Tabs Selector */}
        <div className="flex items-center gap-1 bg-gray-100/80 p-1 rounded-2xl self-start sm:self-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab("daily")}
            className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === "daily"
                ? "bg-white text-[#087F68] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <ShieldAlert size={14} className={activeTab === "daily" ? "text-[#087F68]" : "text-gray-400"} />
            <span>{t("Daily Hazards (Tetanus, Rabies, Flu)", "দৈনিক ঝুঁকি (Tetanus, Rabies, Flu)")}</span>
          </button>

          <button
            onClick={() => setActiveTab("baby")}
            className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === "baby"
                ? "bg-white text-[#087F68] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Baby size={14} className={activeTab === "baby" ? "text-[#087F68]" : "text-gray-400"} />
            <span>{t("Baby Dosages Schedule", "শিশুর টিকার সময়সূচি")}</span>
          </button>

          <button
            onClick={() => setActiveTab("care")}
            className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === "care"
                ? "bg-white text-[#087F68] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Thermometer size={14} className={activeTab === "care" ? "text-[#087F68]" : "text-gray-400"} />
            <span>{t("Post-Vaccine Care", "টিকা-পরবর্তী যত্ন")}</span>
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 2. TAB 1: DAILY HAZARDS (TETANUS, RABIES, ETC.)      */}
      {/* ---------------------------------------------------- */}
      {activeTab === "daily" && (
        <div className="space-y-6">
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
            {isBn ? (
              <>প্রতিদিনই দুর্ঘটনা ঘটতে পারে: মরিচা ধরা পেরেক, প্রাণীর আঁচড় বা শ্বাসতন্ত্রের সংক্রমণ। সঠিক <b>সময়সীমা</b> ও <b>প্রোটোকল</b> জানা থাকলে স্থায়ী ক্ষতি এড়ানো যায়।</>
            ) : (
              <>Accidents happen every day: stepping on a rusty nail, animal scratches, or sudden respiratory epidemics. Knowing the <b>exact action window</b> and <b>protocol</b> prevents permanent disability and fatality.</>
            )}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Selector List (4 cols) */}
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-1">
                {t("Select Everyday Scenario", "দৈনন্দিন পরিস্থিতি নির্বাচন করুন")}
              </span>

              <div className="space-y-2">
                {DAILY_VACCINES.map((item) => {
                  const isSelected = selectedDailyId === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedDailyId(item.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "bg-[#F3FAF7] border-[#087F68] shadow-xs"
                          : "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50"
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${item.badgeColor}`}>
                            {item.code}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-sm text-[#172D2A]">{t(item.name)}</h4>
                        <p className="text-[11px] text-gray-500 line-clamp-1">{t(item.urgency)}</p>
                      </div>
                      <ChevronRight size={16} className={isSelected ? "text-[#087F68]" : "text-gray-300"} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Detailed Card (8 cols) */}
            <div className="lg:col-span-8 bg-gradient-to-b from-[#F9FCFA] to-white rounded-2xl border border-[#D7ECE3] p-5 sm:p-7 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D7ECE3] pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-red-100 text-red-700">
                    <Clock size={12} />
                    <span>{t(currentDaily.urgency)}</span>
                  </div>
                  <h3 className="text-xl font-black text-[#172D2A]">{t(currentDaily.name)}</h3>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[11px] text-gray-400 block font-semibold">{t("Action Window", "ব্যবস্থার সময়সীমা")}</span>
                  <span className="text-xs font-bold text-gray-800">{t(currentDaily.actionWindow)}</span>
                </div>
              </div>

              {/* Scenarios We Face Daily */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <AlertTriangle size={13} className="text-amber-600" />
                  <span>{t("Everyday Situations Requiring Immediate Action:", "যেসব দৈনন্দিন ঘটনায় দ্রুত ব্যবস্থা নেওয়া জরুরি:")}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentDaily.scenarios.map((sc, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-white border border-[#E3EEE9] text-xs font-medium text-gray-700 flex items-start gap-2 shadow-2xs"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#E5F5EF] text-[#087F68] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-snug">{t(sc)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Protocol */}
              <div className="p-4 rounded-xl bg-white border border-[#087F68]/20 shadow-2xs space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#087F68] flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#087F68]" />
                  <span>{t("Immediate Medical Protocol:", "তাৎক্ষণিক চিকিৎসা প্রোটোকল:")}</span>
                </h4>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                  {t(currentDaily.protocol)}
                </p>
              </div>

              {/* Danger Warning & Booster */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-200/60 text-red-900 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-700">
                    <AlertOctagon size={14} />
                    <span>{t("Fatal Risk If Ignored", "অবহেলায় প্রাণঘাতী ঝুঁকি")}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-red-800">{t(currentDaily.dangerIfIgnored)}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 text-emerald-900 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#087F68]">
                    <ShieldCheck size={14} />
                    <span>{t("Booster & Long-Term Shield", "বুস্টার ও দীর্ঘমেয়াদী সুরক্ষা")}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-emerald-800">{t(currentDaily.boosterSchedule)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 3. TAB 2: BABY & INFANT SCHEDULE (WHO/EPI DOSAGES)   */}
      {/* ---------------------------------------------------- */}
      {activeTab === "baby" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl">
              {t(
                "Complete pediatric immunization schedule according to WHO and the national Expanded Programme on Immunization (EPI). Complete every milestone on time to guarantee childhood survival and immunity.",
                "WHO এবং জাতীয় সম্প্রসারিত টিকাদান কর্মসূচি (EPI) অনুযায়ী শিশুর পূর্ণাঙ্গ টিকার সময়সূচি। শিশুর রোগপ্রতিরোধ ক্ষমতা নিশ্চিতে প্রতিটি ডোজ সময়মতো সম্পন্ন করুন।"
              )}
            </p>

            <span className="text-xs font-bold px-3 py-1 rounded-xl bg-emerald-50 text-[#087F68] border border-emerald-200 self-start sm:self-auto">
              {t("Pediatric Standard Guidelines", "শিশু টিকাদান আদর্শ নির্দেশিকা")}
            </span>
          </div>

          {/* Age Milestone Selector Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
            {BABY_VACCINES.map((b) => (
              <button
                key={b.age}
                onClick={() => setSelectedBabyAge(b.age)}
                className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  selectedBabyAge === b.age
                    ? "bg-[#087F68] text-white shadow-xs"
                    : "bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Calendar size={13} />
                <span>{t(b.ageLabel)}</span>
              </button>
            ))}
          </div>

          {/* Active Milestone Card */}
          <div className="bg-gradient-to-b from-[#F7FBFA] to-white rounded-2xl border border-[#D5EAE2] p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#087F68] text-white flex items-center justify-center font-black text-sm">
                  <Baby size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F68]">{t("Milestone Timeline", "বয়সভিত্তিক ধাপ")}</span>
                  <h3 className="text-lg font-black text-[#172D2A]">{t(currentBaby.ageLabel)}</h3>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2 max-w-md">
                <Info size={15} className="text-amber-600 shrink-0" />
                <span><b>{t("Care Note:", "যত্ন নির্দেশনা:")}</b> {t(currentBaby.keyCareTip)}</span>
              </div>
            </div>

            {/* Vaccine Dosages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentBaby.vaccines.map((vac, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 shadow-2xs hover:border-[#087F68]/40 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-sm text-[#172D2A]">{vac.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#DFF5EE] text-[#087F68]">
                          {t("Dose:", "ডোজ:")} {t(vac.dosage)}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">
                          {t(vac.route)}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      📍 {t(vac.site)}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-1">
                    <span className="font-bold text-gray-700 block">{t("Protection:", "সুরক্ষা:")}</span>
                    <p className="text-[11px] leading-relaxed text-gray-600">{t(vac.protectsAgainst)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 4. TAB 3: POST-VACCINE CARE & FEVER GUIDE            */}
      {/* ---------------------------------------------------- */}
      {activeTab === "care" && (
        <div className="space-y-6">
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
            {t(
              "After vaccination, a mild immune response (low-grade fever, irritability, localized tenderness) is completely normal and indicates antibodies are being formed. Here is how to care for your baby safely.",
              "টিকা নেওয়ার পর হালকা জ্বর, সামান্য অস্বস্তি বা ইনজেকশনের স্থানে ব্যথা হওয়া সম্পূর্ণ স্বাভাবিক; এটি শরীরে অ্যান্টিবডি তৈরির লক্ষণ। নিরাপদে শিশুর যত্ন নেওয়ার উপায়:"
            )}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Box 1: Normal Reactions vs When to Worry */}
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#087F68] flex items-center justify-center font-bold">
                <Thermometer size={18} />
              </div>
              <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Normal Expected Signs", "স্বাভাবিক প্রতিক্রিয়া")}</h4>
              <ul className="text-xs text-gray-600 space-y-1.5 list-disc pl-4">
                <li>{t("Low-grade fever (37.5°C – 38.5°C) lasting 24–48 hours.", "হালকা জ্বর (37.5°C – 38.5°C) যা ২৪–৪৮ ঘণ্টা স্থায়ী হতে পারে।")}</li>
                <li>{t("Mild redness, soreness, or slight swelling at the thigh.", "টিকার স্থানে সামান্য লালচে ভাব, ব্যথা বা হালকা ফোলা।")}</li>
                <li>{t("Increased sleepiness or mild fussiness during feeding.", "অতিরিক্ত ঘুম বা খাওয়ার সময় সামান্য অস্থিরতা।")}</li>
              </ul>
              <div className="pt-2 border-t border-gray-100 text-[11px] text-[#087F68] font-bold">
                ✓ {t("Sign of an active, healthy immune reaction.", "সুস্থ রোগপ্রতিরোধ প্রতিক্রিয়ার লক্ষণ।")}
              </div>
            </div>

            {/* Box 2: Home Soothing Rules */}
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Droplets size={18} />
              </div>
              <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Soothing & Comfort Steps", "স্বস্তি দেওয়ার ঘরোয়া উপায়")}</h4>
              <ul className="text-xs text-gray-600 space-y-1.5 list-disc pl-4">
                <li><b>{t("Cool Damp Cloth:", "ঠান্ডা ভেজা কাপড়:")}</b> {t("Place gently on the injection site for 5–10 mins to reduce soreness.", "ব্যথা কমাতে টিকার স্থানে ৫–১০ মিনিট আলতো করে ধরুন।")}</li>
                <li><b>{t("Never use ice directly:", "সরাসরি বরফ দেবেন না:")}</b> {t("Can cause ice-burn on delicate infant skin.", "শিশুর কোমল ত্বকে বরফ সরাসরি দিলে ক্ষতি হতে পারে।")}</li>
                <li><b>{t("Frequent Breastfeeding:", "বারবার মায়ের দুধ খাওয়ানো:")}</b> {t("Provides extra hydration and skin-to-skin comfort.", "শরীরে পানিশূন্যতা রোধ করে এবং শিশুকে স্বস্তি দেয়।")}</li>
                <li><b>{t("Light Clothing:", "হালকা পোশাক:")}</b> {t("Do not overbundle a feverish infant in thick blankets.", "জ্বর থাকলে শিশুকে ভারী কম্বলে ঢেকে রাখবেন না।")}</li>
              </ul>
            </div>

            {/* Box 3: Paracetamol Infant Drops Formula */}
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <HeartPulse size={18} />
              </div>
              <h4 className="font-extrabold text-sm text-[#172D2A]">{t("Infant Paracetamol Drops", "শিশুর Paracetamol ড্রপস")}</h4>
              <div className="p-2.5 rounded-xl bg-[#F4FAF8] border border-[#D5EAE2] text-xs text-[#087F68] font-bold">
                {t("Formula: 10 – 15 mg per kg body weight", "মাত্রা: প্রতি কেজি ওজনে 10 – 15 mg")}
              </div>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                {t("If baby is in pain or fever >38.5°C, administer weight-calculated paracetamol drops every 4–6 hours (max 4 doses/day) using the calibrated pack dropper.", "শিশুর ব্যথা বা >38.5°C জ্বর হলে ওজন অনুযায়ী ৪–৬ ঘণ্টা পরপর Paracetamol ড্রপস দিন (দৈনিক সর্বোচ্চ ৪ ডোজ)।")}
              </p>
              <div className="p-2 rounded-lg bg-red-50 border border-red-200 text-[11px] font-bold text-red-700">
                ⚠️ {t("NEVER give Aspirin to children (risk of fatal Reye's Syndrome).", "শিশুদের কখনোই Aspirin দেবেন না (Reye's Syndrome-এর ঝুঁকি)।")}
              </div>
            </div>
          </div>

          {/* Red Flag Emergency Box */}
          <div className="p-4 rounded-2xl bg-red-50/80 border border-red-200 text-red-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold shrink-0">
                <AlertOctagon size={18} />
              </div>
              <div>
                <h5 className="font-black text-xs sm:text-sm text-red-800">
                  {t("When to Seek Immediate Hospital Care (Red Flags)", "কখন দ্রুত হাসপাতালে নেবেন (জরুরি লক্ষণ)")}
                </h5>
                <p className="text-[11px] sm:text-xs text-red-700">
                  {t("Fever >39°C (102.2°F), continuous inconsolable high-pitched crying for >3 hours, limpness, breathing difficulties, or seizures.", "তীব্র জ্বর >39°C, ৩ ঘণ্টার বেশি একটানা তীব্র কান্না, নেতিয়ে পড়া, শ্বাসকষ্ট বা খিঁচুনি।")}
                </p>
              </div>
            </div>

            <a
              href="tel:999"
              className="px-3.5 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700 transition shadow-xs whitespace-nowrap self-start sm:self-auto"
            >
              {t("Emergency Helpline: 999", "জরুরি হেল্পলাইন: ৯৯৯")}
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
