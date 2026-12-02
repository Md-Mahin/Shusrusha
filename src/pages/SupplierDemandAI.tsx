import { useState } from "react";
import SupplierDemandAIAnimation from "../components/SupplierDemandAIAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  CheckCircle2,
  MapPin,
  Pill,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

type SurgeInsight = {
  id: string;
  condition: string;
  severity: "Critical Surge" | "High Surge" | "Moderate" | "Stable";
  percentage: string;
  direction: "up" | "down" | "flat";
  targetMeds: string[];
  affectedZones: string;
  recommendation: string;
  confidence: number;
};

const insights: SurgeInsight[] = [
  {
    id: "INS-01",
    condition: "Dengue & Dehydration Epidemic Risk",
    severity: "Critical Surge",
    percentage: "+145%",
    direction: "up",
    targetMeds: ["Normal Saline 1000ml", "Napa 500mg", "ORS Sachets"],
    affectedZones: "Mirpur, Dhanmondi, Old Dhaka (Mitford Hub)",
    recommendation: "Pre-order 1,200 cartons of IV infusion saline directly from Beximco Infusions to prevent citywide shortages.",
    confidence: 94,
  },
  {
    id: "INS-02",
    condition: "Seasonal Respiratory & Asthma Onset",
    severity: "High Surge",
    percentage: "+65%",
    direction: "up",
    targetMeds: ["Monas 10mg", "Salbutamol Inhalers", "Tusca Syrup"],
    affectedZones: "Uttara, Mohakhali, Gazipur Industrial Belt",
    recommendation: "Restock bronchodilators and Montelukast 10mg batches before winter particulate matter peaks.",
    confidence: 91,
  },
  {
    id: "INS-03",
    condition: "Gastric & Acid-Peptic Turnover",
    severity: "Stable",
    percentage: "+8%",
    direction: "flat",
    targetMeds: ["Seclo 20mg", "Maxpro 20mg", "Antacid Plus"],
    affectedZones: "All Dhaka Metropolitan Hubs",
    recommendation: "Sustain steady bi-weekly delivery cadence. No acute buffer expansion necessary.",
    confidence: 96,
  },
  {
    id: "INS-04",
    condition: "Bacterial Infection Antibiotic Turnover",
    severity: "Moderate",
    percentage: "-12%",
    direction: "down",
    targetMeds: ["Ciprocin 500mg", "Moxaclav 625mg"],
    affectedZones: "Tejgaon & Mirpur Sectors",
    recommendation: "Current depot reserve exceeds 60-day turnover velocity. Avoid excessive new commitments.",
    confidence: 88,
  },
];

const clusterPressure = [
  { zone: "Dhanmondi / Panthapath", pressure: 92, label: "Critical Demand", meds: "Saline, Napa, ICU Sedatives" },
  { zone: "Mirpur / Pallabi", pressure: 84, label: "High Demand", meds: "Pediatric Syrups, Antibiotics" },
  { zone: "Uttara Sector 1-14", pressure: 68, label: "Moderate Demand", meds: "Cardiovascular & Daily Meds" },
  { zone: "Old Dhaka / Mitford", pressure: 95, label: "Extreme Hub Pressure", meds: "All Bulk Generic Batches" },
];

export default function SupplierDemandAI() {
  const { t } = useLanguage();
  const [poGenerated, setPoGenerated] = useState(false);
  const [activeTab, setActiveTab] = useState<"All" | "Critical" | "Stable">("All");

  function handleGeneratePO() {
    setPoGenerated(true);
    setTimeout(() => setPoGenerated(false), 4000);
  }

  const filteredInsights = insights.filter((item) => {
    if (activeTab === "Critical") return item.severity.includes("Surge");
    if (activeTab === "Stable") return item.severity === "Stable" || item.severity === "Moderate";
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Top Animated AI Forecast Banner with Merged Model Status, Filters & CTA */}
      <SupplierDemandAIAnimation>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#172D2A]">
              {t("Shusrusha HealthCast v2.4", "পূর্বাভাস মডেল: Shusrusha HealthCast v2.4")}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-green-100 text-[#087F68]">
              {t("Confidence: 94.2%", "নির্ভরযোগ্যতা: ৯৪.২%")}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              {(["All", "Critical", "Stable"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    activeTab === tab
                      ? "bg-[#087F68] text-white shadow-sm"
                      : "bg-white text-gray-600 border border-[#E9D5FF] hover:bg-purple-50"
                  }`}
                >
                  {tab === "All" ? t("All", "সব") : tab === "Critical" ? t("Critical", "সংকটপূর্ণ") : t("Stable", "স্থিতিশীল")}
                </button>
              ))}
            </div>

            <button
              onClick={handleGeneratePO}
              className="px-4 py-1.5 rounded-xl bg-[#087F68] hover:bg-[#066352] text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
            >
              <Sparkles size={14} />
              <span>{t("Auto-Draft Manufacturer PO")}</span>
            </button>
          </div>
        </div>
      </SupplierDemandAIAnimation>

      {poGenerated && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="text-[#087F68] shrink-0" size={18} />
          <div>
            <p className="font-semibold text-xs text-[#172D2A]">
              {t("Manufacturer Reorder Drafted via Gemini AI!", "Gemini AI-এর মাধ্যমে প্রস্তুতকারকের রিঅর্ডার খসড়া তৈরি হয়েছে!")}
            </p>
            <p className="text-[11px] text-gray-600">
              {t("Drafted 1,200 cartons Normal Saline (Beximco) + 600 cartons Napa Extend.", "চাহিদা অনুযায়ী 1,200 কার্টন Normal Saline + 600 কার্টন Napa Extend-এর খসড়া তৈরি হয়েছে।")}
            </p>
          </div>
        </div>
      )}

      {/* Surge Predictions Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredInsights.map((insight) => (
          <div
            key={insight.id}
            className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 space-y-3 hover:shadow-sm transition"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    insight.severity === "Critical Surge"
                      ? "bg-red-50 text-red-700 border border-red-200"
                      : insight.severity === "High Surge"
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "bg-blue-50 text-blue-700 border border-blue-200"
                  }`}
                >
                  {t(insight.severity)}
                </span>
                <h3 className="font-bold text-base text-[#172D2A] mt-2">
                  {t(insight.condition)}
                </h3>
              </div>

              <div
                className={`flex items-center gap-1 font-bold text-lg ${
                  insight.direction === "up"
                    ? "text-red-600"
                    : insight.direction === "down"
                    ? "text-blue-600"
                    : "text-gray-600"
                }`}
              >
                {insight.direction === "up" ? (
                  <TrendingUp size={20} />
                ) : (
                  <TrendingDown size={20} />
                )}
                <span>{insight.percentage}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-gray-600">
                <MapPin size={14} className="text-[#087F68] shrink-0" />
                <span><b>{t("High Impact Zones:", "উচ্চ প্রভাবিত এলাকা:")}</b> {insight.affectedZones}</span>
              </div>

              <div className="flex items-center gap-1.5 text-gray-600">
                <Pill size={14} className="text-[#087F68] shrink-0" />
                <span>
                  <b>{t("Target Medications:", "লক্ষ্য ওষুধসমূহ:")}</b>{" "}
                  {insight.targetMeds.map((med) => (
                    <span
                      key={med}
                      className="inline-block bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-[11px] font-medium mr-1 my-0.5"
                    >
                      {med}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F5FAF8] border border-[#EEF2F0] text-xs">
              <p className="font-semibold text-[#087F68] flex items-center gap-1.5">
                <Sparkles size={13} />
                <span>{t("AI Restocking Recommendation", "AI রিস্টকিং পরামর্শ")}</span>
              </p>
              <p className="text-gray-600 mt-1 leading-relaxed">
                {t(insight.recommendation)}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Cluster Pressure Breakdown */}
      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-bold text-[#172D2A] mb-3.5">
          {t("Dhaka Regional Pharmacy Demand Pressure", "ঢাকা আঞ্চলিক ফার্মেসি চাহিদার চাপ")}
        </h3>

        <div className="space-y-3">
          {clusterPressure.map((cluster) => (
            <div key={cluster.zone} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-800">
                  {cluster.zone}
                </span>
                <span className="font-semibold text-gray-600">
                  {t(cluster.label)} ({cluster.pressure}%)
                </span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    cluster.pressure > 90
                      ? "bg-red-500"
                      : cluster.pressure > 75
                      ? "bg-orange-500"
                      : "bg-[#087F68]"
                  }`}
                  style={{ width: `${cluster.pressure}%` }}
                />
              </div>

              <p className="text-[11px] text-gray-400">
                {t("Primary demand drivers:", "প্রধান চাহিদার ওষুধ:")} {cluster.meds}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
