import { useState } from "react";
import { Link } from "react-router-dom";
import SupplierWarehouseAnimation from "../components/SupplierWarehouseAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Package,
  Pill,
  ShieldAlert,
  Sparkles,
  Truck,
  XCircle,
} from "lucide-react";

type RequestStatus = "Pending" | "Accepted" | "Rejected";

type RecentRequest = {
  id: number;
  pharmacy: string;
  location: string;
  medicine: string;
  quantity: number;
  total: number;
  date: string;
  status: RequestStatus;
};

const initialRequests: RecentRequest[] = [
  {
    id: 1,
    pharmacy: "MediCare Pharmacy",
    location: "Dhanmondi, Dhaka",
    medicine: "Napa 500mg",
    quantity: 200,
    total: 2400,
    date: "Today, 11:30 AM",
    status: "Pending",
  },
  {
    id: 2,
    pharmacy: "Popular Pharmacy",
    location: "Mirpur, Dhaka",
    medicine: "Seclo 20mg",
    quantity: 100,
    total: 6500,
    date: "Today, 09:15 AM",
    status: "Pending",
  },
  {
    id: 3,
    pharmacy: "City Pharmacy",
    location: "Uttara, Dhaka",
    medicine: "Normal Saline 1000ml",
    quantity: 150,
    total: 10500,
    date: "Yesterday",
    status: "Accepted",
  },
];

const fastMoving = [
  { name: "Napa 500mg (Paracetamol)", stock: 1500, capacity: 2000, demand: "High", price: 12 },
  { name: "Normal Saline 1000ml", stock: 240, capacity: 1000, demand: "Surging (+140%)", price: 70 },
  { name: "Seclo 20mg (Omeprazole)", stock: 800, capacity: 1200, demand: "Stable", price: 65 },
  { name: "Monas 10mg (Montelukast)", stock: 120, capacity: 500, demand: "Expiring Soon", price: 15 },
];

export default function SupplierDashboard() {
  const { t } = useLanguage();
  const [requests, setRequests] = useState<RecentRequest[]>(initialRequests);

  function handleAction(id: number, status: RequestStatus) {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status } : req))
    );
  }

  const pendingCount = requests.filter((r) => r.status === "Pending").length;

  return (
    <div className="space-y-4">
      {/* Left Half Animation + Right Half 2x2 KPI Buttons */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#087F68]">{t("B2B Supply Chain")}</p>
              <h1 className="text-lg sm:text-xl font-bold text-[#172D2A] leading-tight truncate">
                {t("Supplier Operations Dashboard")}
              </h1>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-[#F5FAF8] border border-[#E7EFEB] px-2.5 py-1.5 rounded-xl text-xs font-medium text-gray-700 shrink-0">
              <Truck size={14} className="text-[#087F68]" />
              <span>{t("Active Fleet: 6 Vans Dispatched")}</span>
            </div>
          </div>

          <SupplierWarehouseAnimation />
        </div>

        <div className="flex flex-col gap-3 h-full">
          <div className="grid grid-cols-2 gap-3 flex-1">
            <Link
              to="/supplier/requests"
              className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 bg-orange-50 rounded-xl text-orange-600 flex items-center justify-center shrink-0">
                  <Clock size={17} />
                </div>
                <span className="text-xs font-bold text-gray-700 truncate">
                  {t("Pending Requests")}
                </span>
              </div>
              <span className="text-2xl font-bold text-[#172D2A] shrink-0">{pendingCount}</span>
            </Link>

            <Link
              to="/supplier/requests"
              className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 bg-green-50 rounded-xl text-[#087F68] flex items-center justify-center shrink-0">
                  <CheckCircle2 size={17} />
                </div>
                <span className="text-xs font-bold text-gray-700 truncate">
                  {t("Fulfilled Orders")}
                </span>
              </div>
              <span className="text-2xl font-bold text-[#172D2A] shrink-0">142</span>
            </Link>

            <Link
              to="/supplier/inventory"
              className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 bg-blue-50 rounded-xl text-blue-600 flex items-center justify-center shrink-0">
                  <Package size={17} />
                </div>
                <span className="text-xs font-bold text-gray-700 truncate">
                  {t("Wholesale SKUs")}
                </span>
              </div>
              <span className="text-2xl font-bold text-[#172D2A] shrink-0">48</span>
            </Link>

            <Link
              to="/supplier/batch-tracker"
              className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 bg-red-50 rounded-xl text-red-600 flex items-center justify-center shrink-0">
                  <ShieldAlert size={17} />
                </div>
                <span className="text-xs font-bold text-gray-700 truncate">
                  {t("Expiring Batches")}
                </span>
              </div>
              <span className="text-2xl font-bold text-red-600 shrink-0">1</span>
            </Link>
          </div>

          <Link
            to="/supplier/demand-ai"
            className="group bg-gradient-to-r from-[#087F68] to-[#0D9488] hover:brightness-105 rounded-2xl px-4 py-3 text-white flex items-center justify-between gap-3 shadow-xs transition"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-green-100">
                <Sparkles size={13} className="shrink-0" />
                <span>{t("Gemini AI Demand Intelligence")}</span>
              </div>
              <p className="text-sm font-bold leading-snug truncate mt-0.5">
                {t("Saline & Paracetamol Demand Surge Predicted (+140%)")}
              </p>
            </div>
            <ArrowRight size={17} className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Main Content Grid: Requests & Fast-Moving Stock */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Restock Requests (2 cols) */}
        <div className="lg:col-span-2 bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-base sm:text-lg font-bold text-[#172D2A]">
              {t("Recent Restock Requests")}
            </h2>
            <Link
              to="/supplier/requests"
              className="text-xs font-semibold text-[#087F68] hover:underline flex items-center gap-1"
            >
              <span>{t("View all")} ({requests.length})</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="space-y-2.5">
            {requests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl border border-[#EEF2F0] hover:border-gray-300 transition"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#E5F5EF] text-[#087F68] shrink-0 mt-0.5">
                    <Pill size={19} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-[#172D2A]">
                        {req.medicine}
                      </h4>
                      <span className="text-xs font-medium text-gray-500">
                        x{req.quantity} {t("boxes")}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {req.pharmacy} • {req.location}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-1">
                      {req.date} • {t("Total:")} ৳{req.total.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {req.status === "Pending" ? (
                    <>
                      <button
                        onClick={() => handleAction(req.id, "Accepted")}
                        className="px-3.5 py-1.5 rounded-lg bg-[#087F68] text-white text-xs font-semibold hover:bg-[#066352] transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 size={14} />
                        <span>{t("Accept")}</span>
                      </button>
                      <button
                        onClick={() => handleAction(req.id, "Rejected")}
                        className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 transition flex items-center gap-1.5"
                      >
                        <XCircle size={14} />
                        <span>{t("Reject")}</span>
                      </button>
                    </>
                  ) : (
                    <span
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${
                        req.status === "Accepted"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {t(req.status)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fast-Moving SKUs & Buffer Status */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base sm:text-lg font-bold text-[#172D2A]">
                {t("Depot Stock Levels")}
              </h3>
              <Link
                to="/supplier/inventory"
                className="text-xs font-semibold text-[#087F68] hover:underline"
              >
                {t("Manage")}
              </Link>
            </div>

            <div className="space-y-3">
              {fastMoving.map((item) => {
                const percentage = Math.round((item.stock / item.capacity) * 100);
                const isLow = percentage < 30;

                return (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-gray-800">
                        {item.name}
                      </span>
                      <span
                        className={`font-semibold ${
                          isLow ? "text-red-600" : "text-gray-600"
                        }`}
                      >
                        {item.stock} / {item.capacity}
                      </span>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isLow ? "bg-red-500" : "bg-[#087F68]"
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>৳{item.price} {t("/ unit wholesale")}</span>
                      <span className={isLow ? "text-red-500 font-medium" : ""}>
                        {t(item.demand)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EEF2F0]">
            <Link
              to="/supplier/batch-tracker"
              className="flex items-center justify-between text-xs text-gray-600 hover:text-[#087F68] font-medium"
            >
              <span>{t("Review Batch & Expiry Timeline")}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
