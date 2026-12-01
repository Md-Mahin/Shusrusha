import { useMemo, useState } from "react";
import SupplierRequestsAnimation from "../components/SupplierRequestsAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Pill,
  Search,
  Truck,
  XCircle,
} from "lucide-react";

type RequestStatus = "Pending" | "Accepted" | "Rejected";

type PharmacyOrder = {
  id: number;
  orderNumber: string;
  pharmacy: string;
  location: string;
  medicine: string;
  generic: string;
  quantity: number;
  unitPrice: number;
  total: number;
  date: string;
  priority: "Emergency" | "Standard";
  status: RequestStatus;
  depotAvailable: number;
};

const initialOrders: PharmacyOrder[] = [
  {
    id: 1,
    orderNumber: "ORD-2026-901",
    pharmacy: "MediCare Pharmacy",
    location: "Dhanmondi, Dhaka",
    medicine: "Napa 500mg",
    generic: "Paracetamol",
    quantity: 200,
    unitPrice: 12,
    total: 2400,
    date: "Today, 11:30 AM",
    priority: "Emergency",
    status: "Pending",
    depotAvailable: 1500,
  },
  {
    id: 2,
    orderNumber: "ORD-2026-902",
    pharmacy: "Popular Pharmacy",
    location: "Mirpur, Dhaka",
    medicine: "Seclo 20mg",
    generic: "Omeprazole",
    quantity: 100,
    unitPrice: 65,
    total: 6500,
    date: "Today, 09:15 AM",
    priority: "Standard",
    status: "Pending",
    depotAvailable: 800,
  },
  {
    id: 3,
    orderNumber: "ORD-2026-903",
    pharmacy: "Square Care Dispensary",
    location: "Panthapath, Dhaka",
    medicine: "Normal Saline 1000ml",
    generic: "0.9% Sodium Chloride",
    quantity: 300,
    unitPrice: 70,
    total: 21000,
    date: "Today, 08:45 AM",
    priority: "Emergency",
    status: "Pending",
    depotAvailable: 240,
  },
  {
    id: 4,
    orderNumber: "ORD-2026-889",
    pharmacy: "City Pharmacy",
    location: "Uttara, Dhaka",
    medicine: "Ace 500mg",
    generic: "Paracetamol",
    quantity: 150,
    unitPrice: 10,
    total: 1500,
    date: "Yesterday",
    priority: "Standard",
    status: "Accepted",
    depotAvailable: 1200,
  },
  {
    id: 5,
    orderNumber: "ORD-2026-880",
    pharmacy: "Care Point Pharmacy",
    location: "Mohammadpur, Dhaka",
    medicine: "Monas 10mg",
    generic: "Montelukast",
    quantity: 80,
    unitPrice: 15,
    total: 1200,
    date: "Nov 28, 2026",
    priority: "Standard",
    status: "Rejected",
    depotAvailable: 120,
  },
  {
    id: 6,
    orderNumber: "ORD-2026-874",
    pharmacy: "Lazz Pharma Central",
    location: "Kalabagan, Dhaka",
    medicine: "Napa Extend",
    generic: "Paracetamol 665mg",
    quantity: 250,
    unitPrice: 25,
    total: 6250,
    date: "Nov 27, 2026",
    priority: "Standard",
    status: "Accepted",
    depotAvailable: 600,
  },
];

export default function SupplierRequests() {
  const { t } = useLanguage();
  const [orders, setOrders] = useState<PharmacyOrder[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | RequestStatus>("All");

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesSearch =
        order.pharmacy.toLowerCase().includes(q) ||
        order.medicine.toLowerCase().includes(q) ||
        order.location.toLowerCase().includes(q) ||
        order.orderNumber.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  function updateStatus(id: number, status: RequestStatus) {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order))
    );
  }

  const counts = {
    All: orders.length,
    Pending: orders.filter((o) => o.status === "Pending").length,
    Accepted: orders.filter((o) => o.status === "Accepted").length,
    Rejected: orders.filter((o) => o.status === "Rejected").length,
  };

  return (
    <div className="space-y-7">
      {/* 0. Top Animated B2B Procurement & Dispatch Banner */}
      <SupplierRequestsAnimation />

      {/* Page Title */}
      <div>
        <p className="text-sm font-medium text-gray-500">{t("B2B Procurement Queue", "বিটুবি ক্রয়াদেশ সারি")}</p>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">
          {t("Pharmacy Restock Requests", "ফার্মেসি রিস্টক অনুরোধ")}
        </h1>
        <p className="text-gray-500 mt-1">
          {t("Review, approve, and dispatch wholesale pharmaceutical orders.", "পাইকারি ওষুধের অর্ডার পর্যালোচনা, অনুমোদন ও প্রেরণ করুন।")}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(["All", "Pending", "Accepted", "Rejected"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                statusFilter === tab
                  ? "bg-[#087F68] text-white shadow-sm"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {t(tab)} ({counts[tab]})
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 bg-[#F5FAF8] border border-[#EEF2F0] rounded-xl px-3.5 py-2.5 sm:w-80">
          <Search size={17} className="text-gray-400 shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pharmacy, medicine, or location..."
            className="bg-transparent outline-none text-xs w-full text-gray-700"
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white border border-[#E7EFEB] rounded-2xl p-12 text-center text-gray-400">
            <Clock size={36} className="mx-auto mb-2 text-gray-300" />
            <p className="font-semibold text-gray-600">No requests match your filter.</p>
            <p className="text-xs mt-1">Try clearing your search or switching status tabs.</p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const hasStockShortage = order.depotAvailable < order.quantity;

            return (
              <div
                key={order.id}
                className="bg-white border border-[#E7EFEB] rounded-2xl p-5 md:p-6 transition hover:shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Pharmacy Info & Item */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-gray-400">
                        {order.orderNumber}
                      </span>
                      <span className="text-xs font-medium text-gray-300">•</span>
                      <span className="text-xs font-medium text-gray-500">
                        {order.date}
                      </span>
                      {order.priority === "Emergency" && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-red-50 text-red-700 border border-red-200">
                          🚨 Emergency Priority
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-[#172D2A]">
                        {order.pharmacy}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <MapPin size={13} />
                        <span>{order.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <Pill size={15} className="text-[#087F68]" />
                        <span className="font-semibold">{order.medicine}</span>
                        <span className="text-gray-400">({order.generic})</span>
                      </div>
                      <span className="text-gray-300">|</span>
                      <div>
                        Order Quantity: <b className="text-gray-800">{order.quantity} boxes</b>
                      </div>
                      <span className="text-gray-300">|</span>
                      <div>
                        Total: <b className="text-[#087F68]">৳{order.total.toLocaleString()}</b>
                      </div>
                    </div>

                    {/* Stock check indicator */}
                    <div className="text-[11px] flex items-center gap-1.5 pt-1">
                      <span className="text-gray-400">Depot Availability:</span>
                      {hasStockShortage ? (
                        <span className="font-semibold text-red-600">
                          ⚠️ Shortage alert: Only {order.depotAvailable} in depot!
                        </span>
                      ) : (
                        <span className="font-semibold text-green-700">
                          ✓ Adequate depot reserve ({order.depotAvailable} boxes in stock)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: Actions / Status */}
                  <div className="flex flex-col sm:flex-row items-start lg:items-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#EEF2F0]">
                    {order.status === "Pending" ? (
                      <>
                        <button
                          onClick={() => updateStatus(order.id, "Accepted")}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066352] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-sm"
                        >
                          <CheckCircle2 size={16} />
                          <span>Approve & Dispatch</span>
                        </button>
                        <button
                          onClick={() => updateStatus(order.id, "Rejected")}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                        >
                          <XCircle size={16} />
                          <span>Decline</span>
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 ${
                            order.status === "Accepted"
                              ? "bg-green-50 text-green-800 border border-green-200"
                              : "bg-red-50 text-red-800 border border-red-200"
                          }`}
                        >
                          {order.status === "Accepted" ? (
                            <>
                              <Truck size={14} />
                              <span>Dispatched (Van #04)</span>
                            </>
                          ) : (
                            <>
                              <XCircle size={14} />
                              <span>Order Declined</span>
                            </>
                          )}
                        </span>
                        <button
                          onClick={() => updateStatus(order.id, "Pending")}
                          className="text-[11px] text-gray-400 hover:text-gray-600 underline"
                        >
                          Reset
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
