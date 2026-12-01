import { useMemo, useState } from "react";
import SupplierBatchTrackerAnimation from "../components/SupplierBatchTrackerAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Search,
  ShieldCheck,
  Tag,
} from "lucide-react";

type BatchStatus = "Safe" | "Expiring" | "Critical";

type BatchItem = {
  id: string;
  batchNumber: string;
  medicine: string;
  generic: string;
  manufacturer: string;
  mfgDate: string;
  expDate: string;
  daysRemaining: number;
  stockUnits: number;
  dgdaVerified: boolean;
  status: BatchStatus;
  discountFlag: boolean;
};

const initialBatches: BatchItem[] = [
  {
    id: "B-101",
    batchNumber: "BEX-2024-NP9",
    medicine: "Napa 500mg",
    generic: "Paracetamol",
    manufacturer: "Beximco Pharmaceuticals",
    mfgDate: "Jan 2024",
    expDate: "Dec 2026",
    daysRemaining: 215,
    stockUnits: 15000,
    dgdaVerified: true,
    status: "Safe",
    discountFlag: false,
  },
  {
    id: "B-102",
    batchNumber: "INC-2024-MN1",
    medicine: "Monas 10mg",
    generic: "Montelukast",
    manufacturer: "Incepta Pharmaceuticals",
    mfgDate: "Feb 2024",
    expDate: "Jan 2027",
    daysRemaining: 48,
    stockUnits: 1200,
    dgdaVerified: true,
    status: "Expiring",
    discountFlag: true,
  },
  {
    id: "B-103",
    batchNumber: "SQ-2024-SC2",
    medicine: "Seclo 20mg",
    generic: "Omeprazole",
    manufacturer: "Square Pharmaceuticals",
    mfgDate: "Mar 2024",
    expDate: "Feb 2027",
    daysRemaining: 185,
    stockUnits: 8000,
    dgdaVerified: true,
    status: "Safe",
    discountFlag: false,
  },
  {
    id: "B-104",
    batchNumber: "BEX-2024-SL8",
    medicine: "Normal Saline 1000ml",
    generic: "0.9% Sodium Chloride IV",
    manufacturer: "Beximco Infusions Ltd.",
    mfgDate: "May 2024",
    expDate: "Apr 2026",
    daysRemaining: 19,
    stockUnits: 450,
    dgdaVerified: true,
    status: "Critical",
    discountFlag: true,
  },
  {
    id: "B-105",
    batchNumber: "SQ-2024-AC5",
    medicine: "Ace 500mg",
    generic: "Paracetamol",
    manufacturer: "Square Pharmaceuticals",
    mfgDate: "Apr 2024",
    expDate: "Mar 2027",
    daysRemaining: 280,
    stockUnits: 12000,
    dgdaVerified: true,
    status: "Safe",
    discountFlag: false,
  },
  {
    id: "B-106",
    batchNumber: "SMC-2024-OR3",
    medicine: "Oral Rehydration Salts (ORS)",
    generic: "Electrolyte Formula",
    manufacturer: "SMC Enterprise Ltd.",
    mfgDate: "Jun 2024",
    expDate: "May 2027",
    daysRemaining: 340,
    stockUnits: 25000,
    dgdaVerified: true,
    status: "Safe",
    discountFlag: false,
  },
  {
    id: "B-107",
    batchNumber: "BEX-2024-NX4",
    medicine: "Napa Extend",
    generic: "Paracetamol 665mg",
    manufacturer: "Beximco Pharmaceuticals",
    mfgDate: "Feb 2024",
    expDate: "Jan 2027",
    daysRemaining: 75,
    stockUnits: 3200,
    dgdaVerified: true,
    status: "Expiring",
    discountFlag: false,
  },
];

export default function SupplierBatchTracker() {
  const { t } = useLanguage();
  const [batches, setBatches] = useState<BatchItem[]>(initialBatches);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | BatchStatus>("All");

  const filteredBatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    return batches.filter((b) => {
      const matchesSearch =
        b.batchNumber.toLowerCase().includes(q) ||
        b.medicine.toLowerCase().includes(q) ||
        b.generic.toLowerCase().includes(q) ||
        b.manufacturer.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "All" || b.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [batches, search, statusFilter]);

  function toggleDiscount(id: string) {
    setBatches((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, discountFlag: !b.discountFlag } : b
      )
    );
  }

  const counts = {
    All: batches.length,
    Safe: batches.filter((b) => b.status === "Safe").length,
    Expiring: batches.filter((b) => b.status === "Expiring").length,
    Critical: batches.filter((b) => b.status === "Critical").length,
  };

  return (
    <div className="space-y-7">
      {/* 0. Top Animated Batch Expiry & DGDA Compliance Banner */}
      <SupplierBatchTrackerAnimation />

      {/* Title */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087F68]">
          <ShieldCheck size={15} />
          <span>{t("DGDA Drug Quality & Shelf-Life Compliance", "ডিজিডিএ ওষুধের মান ও মেয়াদ তদারকি")}</span>
        </div>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">
          {t("Batch & Expiry Tracker")}
        </h1>
        <p className="text-gray-500 mt-1">
          {t("Monitor pharmaceutical production batches, expiration countdowns, and prevent inventory loss.")}
        </p>
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{t("MONITORED BATCHES", "পর্যবেক্ষণকৃত ব্যাচ")}</span>
            <Tag size={18} className="text-[#087F68]" />
          </div>
          <h3 className="text-3xl font-bold mt-2 text-[#172D2A]">{batches.length}</h3>
          <p className="text-xs text-gray-400 mt-1">{t("Active warehouse lots", "সক্রিয় গুদাম লট")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{t("HEALTHY SHELF-LIFE", "নিরাপদ মেয়াদ")}</span>
            <CheckCircle2 size={18} className="text-green-600" />
          </div>
          <h3 className="text-3xl font-bold mt-2 text-green-700">{counts.Safe}</h3>
          <p className="text-xs text-gray-400 mt-1">{t("> 6 months to expiration", "মেয়াদ > ৬ মাস বাকি")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{t("EXPIRING (< 90 DAYS)", "মেয়াদোত্তীর্ণ হচ্ছে (< ৯০ দিন)")}</span>
            <Clock size={18} className="text-orange-500" />
          </div>
          <h3 className="text-3xl font-bold mt-2 text-orange-600">{counts.Expiring}</h3>
          <p className="text-xs text-gray-400 mt-1">{t("Clearance recommended", "ক্লিয়ারেন্স সুপারিশকৃত")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{t("CRITICAL (< 30 DAYS)", "জরুরি (< ৩০ দিন)")}</span>
            <AlertTriangle size={18} className="text-red-500" />
          </div>
          <h3 className="text-3xl font-bold mt-2 text-red-600">{counts.Critical}</h3>
          <p className="text-xs text-gray-400 mt-1">{t("Action required immediately", "তাৎক্ষণিক ব্যবস্থা প্রয়োজন")}</p>
        </div>
      </section>

      {/* Loss Prevention Strategic Notice */}
      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-orange-50 text-orange-600 shrink-0 mt-0.5">
            <Clock size={22} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#172D2A]">
              {t("Shusrusha Expiry Loss Mitigation Strategy", "শুশ্রূষা মেয়াদোত্তীর্ণজনিত ক্ষতি হ্রাস কৌশল")}
            </h3>
            <p className="text-xs text-gray-500 mt-1 max-w-2xl leading-relaxed">
              {t(
                "When batches enter the 90-day expiration window, Shusrusha automatically prompts high-turnover charitable clinics and hospital emergency dispensaries to purchase them at a 20-30% discount, recovering wholesale capital and preventing medical waste.",
                "কোনো ব্যাচের মেয়াদ ৯০ দিনের মধ্যে এলে শুশ্রূষা স্বয়ংক্রিয়ভাবে দাতব্য ক্লিনিক ও হাসপাতালের জরুরি ডিসপেনসারিতে ২০–৩০% ছাড়ে বিক্রির প্রস্তাব পাঠায়, যা পাইকারি মূলধন রক্ষা করে ও অপচয় কমায়।"
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center shrink-0">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-green-50 text-[#087F68] border border-green-200 flex items-center gap-1.5">
            <ShieldCheck size={14} />
            <span>{t("DGDA 100% Genuine Seals", "DGDA ১০০% আসল সিল")}</span>
          </span>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(["All", "Safe", "Expiring", "Critical"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                statusFilter === tab
                  ? "bg-[#087F68] text-white shadow-sm"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab === "All" ? t("All", "সব") : tab === "Safe" ? t("Safe", "নিরাপদ") : tab === "Expiring" ? t("Expiring", "আসন্ন মেয়াদ") : t("Critical", "সংকটপূর্ণ")} ({counts[tab]})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 bg-[#F5FAF8] border border-[#EEF2F0] rounded-xl px-3.5 py-2 sm:w-72">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("Search batch #, medicine, or pharma...", "ব্যাচ #, ওষুধ বা কোম্পানি খুঁজুন...")}
            className="bg-transparent outline-none text-xs w-full text-gray-700"
          />
        </div>
      </div>

      {/* Batch Table */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5FAF8] border-b border-[#E7EFEB] text-gray-500 uppercase font-semibold">
              <tr>
                <th className="px-5 py-4">{t("Batch Number", "ব্যাচ নম্বর")}</th>
                <th className="px-4 py-4">{t("Medicine & Manufacturer", "ওষুধ ও প্রস্তুতকারক")}</th>
                <th className="px-4 py-4">{t("Mfg / Exp Date", "উৎপাদন / মেয়াদ")}</th>
                <th className="px-4 py-4">{t("Countdown", "বাকি সময়")}</th>
                <th className="px-4 py-4">{t("Quantity", "পরিমাণ")}</th>
                <th className="px-4 py-4">{t("DGDA Status", "DGDA অবস্থা")}</th>
                <th className="px-4 py-4 text-right">{t("Clearance Action", "ক্লিয়ারেন্স ব্যবস্থা")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F0]">
              {filteredBatches.map((batch) => (
                <tr key={batch.id} className="hover:bg-gray-50/70 transition">
                  <td className="px-5 py-4">
                    <p className="font-mono font-bold text-gray-800">{batch.batchNumber}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Lot ID: {batch.id}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-bold text-[#172D2A] text-sm">{batch.medicine}</p>
                    <p className="text-gray-400 mt-0.5">{batch.manufacturer}</p>
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    <p>Mfg: {batch.mfgDate}</p>
                    <p className="font-semibold text-gray-800 mt-0.5">Exp: {batch.expDate}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        batch.status === "Safe"
                          ? "bg-green-50 text-green-700"
                          : batch.status === "Expiring"
                          ? "bg-orange-50 text-orange-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {batch.daysRemaining} {t("days remaining", "দিন বাকি")}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-semibold text-gray-800">
                    {batch.stockUnits.toLocaleString()} {t("units", "টি")}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      <ShieldCheck size={12} />
                      {t("Verified", "যাচাইকৃত")}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => toggleDiscount(batch.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        batch.discountFlag
                          ? "bg-orange-600 text-white hover:bg-orange-700"
                          : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {batch.discountFlag ? t("Flagged: 25% Off", "চিহ্নিত: ২৫% ছাড়") : t("Offer Clearance", "ক্লিয়ারেন্স অফার")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
