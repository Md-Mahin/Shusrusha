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
    <div className="space-y-4">
      {/* Top Animated Batch Expiry Banner with Merged DGDA Compliance Status */}
      <SupplierBatchTrackerAnimation>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#172D2A]">
            {t("Automated 90-Day Expiry Clearance Active", "৯০-দিনের স্বয়ংক্রিয় মেয়াদ ক্লিয়ারেন্স সক্রিয়")}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-50 text-[#087F68] border border-green-200 inline-flex items-center gap-1.5">
            <ShieldCheck size={13} />
            <span>{t("DGDA 100% Genuine Seals", "DGDA ১০০% আসল সিল")}</span>
          </span>
        </div>
      </SupplierBatchTrackerAnimation>

      {/* Compact Single-Line KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-[#E5F5EF] rounded-xl text-[#087F68] flex items-center justify-center shrink-0">
              <Tag size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Monitored Batches", "পর্যবেক্ষণকৃত ব্যাচ")}
            </span>
          </div>
          <span className="text-2xl font-bold text-[#172D2A] shrink-0">{batches.length}</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-green-50 rounded-xl text-green-600 flex items-center justify-center shrink-0">
              <CheckCircle2 size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Healthy Shelf-Life", "নিরাপদ মেয়াদ")}
            </span>
          </div>
          <span className="text-2xl font-bold text-green-700 shrink-0">{counts.Safe}</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-orange-50 rounded-xl text-orange-500 flex items-center justify-center shrink-0">
              <Clock size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Expiring (< 90d)", "আসন্ন মেয়াদ (< ৯০ দিন)")}
            </span>
          </div>
          <span className="text-2xl font-bold text-orange-600 shrink-0">{counts.Expiring}</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-red-50 rounded-xl text-red-500 flex items-center justify-center shrink-0">
              <AlertTriangle size={17} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Critical (< 30d)", "জরুরি (< ৩০ দিন)")}
            </span>
          </div>
          <span className="text-2xl font-bold text-red-600 shrink-0">{counts.Critical}</span>
        </div>
      </section>

      {/* Merged Filter, Search & Batch Table Card */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#EEF2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {(["All", "Safe", "Expiring", "Critical"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  statusFilter === tab
                    ? "bg-[#087F68] text-white shadow-sm"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab === "All" ? t("All", "সব") : tab === "Safe" ? t("Safe", "নিরাপদ") : tab === "Expiring" ? t("Expiring", "আসন্ন মেয়াদ") : t("Critical", "সংকটপূর্ণ")} ({counts[tab]})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-[#F5FAF8] border border-[#EEF2F0] rounded-xl px-3 py-2 sm:w-72">
            <Search size={15} className="text-gray-400 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search batch #, medicine, or pharma...", "ব্যাচ #, ওষুধ বা কোম্পানি খুঁজুন...")}
              className="bg-transparent outline-none text-xs w-full text-gray-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5FAF8] border-b border-[#E7EFEB] text-gray-500 uppercase font-semibold">
              <tr>
                <th className="px-5 py-3">{t("Batch Number", "ব্যাচ নম্বর")}</th>
                <th className="px-4 py-3">{t("Medicine & Manufacturer", "ওষুধ ও প্রস্তুতকারক")}</th>
                <th className="px-4 py-3">{t("Mfg / Exp Date", "উৎপাদন / মেয়াদ")}</th>
                <th className="px-4 py-3">{t("Countdown", "বাকি সময়")}</th>
                <th className="px-4 py-3">{t("Quantity", "পরিমাণ")}</th>
                <th className="px-4 py-3">{t("DGDA Status", "DGDA অবস্থা")}</th>
                <th className="px-4 py-3 text-right">{t("Clearance Action", "ক্লিয়ারেন্স ব্যবস্থা")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F0]">
              {filteredBatches.map((batch) => (
                <tr key={batch.id} className="hover:bg-gray-50/70 transition">
                  <td className="px-5 py-2.5">
                    <p className="font-mono font-bold text-gray-800">{batch.batchNumber}</p>
                    <p className="text-[10px] text-gray-400">Lot ID: {batch.id}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="font-bold text-[#172D2A] text-sm">{batch.medicine}</p>
                    <p className="text-gray-400">{batch.manufacturer}</p>
                  </td>
                  <td className="px-4 py-2.5 text-gray-600">
                    <p>Mfg: {batch.mfgDate}</p>
                    <p className="font-semibold text-gray-800">Exp: {batch.expDate}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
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
                  <td className="px-4 py-2.5 font-semibold text-gray-800">
                    {batch.stockUnits.toLocaleString()} {t("units", "টি")}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      <ShieldCheck size={12} />
                      {t("Verified", "যাচাইকৃত")}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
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
