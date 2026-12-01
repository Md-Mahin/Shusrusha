import { useMemo, useState } from "react";
import PharmacyOrdersAnimation from "../components/PharmacyOrdersAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  CheckCircle2,
  Clock,
  Package,
  Search,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";

type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
type OrderFilter = "All" | OrderStatus;

type Order = {
  id: string;
  customer: string;
  medicine: string;
  quantity: number;
  total: number;
  date: string;
  status: OrderStatus;
};

const initialOrders: Order[] = [
  { id: "ORD-1001", customer: "Rahim Ahmed", medicine: "Napa 500mg", quantity: 2, total: 24, date: "Nov 28, 2026", status: "Pending" },
  { id: "ORD-1002", customer: "Nusrat Jahan", medicine: "Seclo 20mg", quantity: 1, total: 65, date: "Nov 28, 2026", status: "Processing" },
  { id: "ORD-1003", customer: "Karim Hasan", medicine: "Ace 500mg", quantity: 3, total: 30, date: "Nov 27, 2026", status: "Shipped" },
  { id: "ORD-1004", customer: "Ayesha Rahman", medicine: "Napa Extend", quantity: 2, total: 50, date: "Nov 26, 2026", status: "Delivered" },
  { id: "ORD-1005", customer: "Sabbir Hossain", medicine: "Monas 10mg", quantity: 1, total: 15, date: "Nov 25, 2026", status: "Cancelled" },
];

const statuses: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

function statusStyle(status: OrderStatus) {
  switch (status) {
    case "Processing": return "bg-blue-50 text-blue-700";
    case "Shipped": return "bg-purple-50 text-purple-700";
    case "Delivered": return "bg-green-50 text-green-700";
    case "Cancelled": return "bg-red-50 text-red-700";
    default: return "bg-orange-50 text-orange-700";
  }
}

export default function PharmacyOrders() {
  const { t } = useLanguage();
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<OrderFilter>("All");

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesSearch = `${order.id} ${order.customer} ${order.medicine}`.toLowerCase().includes(query);
      return matchesSearch && (filter === "All" || order.status === filter);
    });
  }, [orders, search, filter]);

  const counts = {
    Pending: orders.filter((order) => order.status === "Pending").length,
    Processing: orders.filter((order) => order.status === "Processing").length,
    Shipped: orders.filter((order) => order.status === "Shipped").length,
    Delivered: orders.filter((order) => order.status === "Delivered").length,
  };

  function updateStatus(id: string, status: OrderStatus) {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
  }

  const summary = [
    { label: "Pending", value: counts.Pending, icon: Clock },
    { label: "Processing", value: counts.Processing, icon: Package },
    { label: "Shipped", value: counts.Shipped, icon: Truck },
    { label: "Delivered", value: counts.Delivered, icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-6">
      {/* 0. Top Animated Pharmacy Dispensing & Orders Banner */}
      <PharmacyOrdersAnimation />

      <div>
        <p className="text-sm text-gray-500">{t("Pharmacy Management")}</p>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">{t("Orders")}</h1>
        <p className="text-gray-500 mt-2">{t("Manage customer orders and track their delivery progress.", "গ্রাহকদের অর্ডার পরিচালনা এবং ডেলিভারির অবস্থান দেখুন।")}</p>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summary.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
            <Icon size={22} className="text-[#087F68]" />
            <h2 className="text-3xl font-bold mt-3">{value}</h2>
            <p className="text-sm text-gray-500 mt-1">{t(`${label} Orders`)}</p>
          </div>
        ))}
      </section>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#172D2A]">{t("Order History")}</h2>
            <p className="text-sm text-gray-400 mt-1">{t("Sample customer orders for demonstration.", "প্রদর্শনের জন্য নমুনা গ্রাহক অর্ডার তালিকা।")}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <label className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-3 sm:w-64">
              <Search size={18} className="text-gray-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Search orders...", "অর্ডার খুঁজুন...")} className="bg-transparent outline-none text-sm w-full" />
            </label>
            <label className="sr-only" htmlFor="order-status-filter">{t("Filter orders by status", "অবস্থা অনুযায়ী অর্ডার ফিল্টার")}</label>
            <select id="order-status-filter" value={filter} onChange={(event) => setFilter(event.target.value as OrderFilter)} className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white">
              <option value="All">{t("All", "সব")}</option>{statuses.map((status) => <option key={status} value={status}>{t(status)}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <article key={order.id} className="border border-[#E7EFEB] rounded-xl p-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl"><ShoppingBag size={22} /></div>
                  <div>
                    <h3 className="font-bold text-[#172D2A]">{order.id}</h3>
                    <p className="text-sm text-gray-600 mt-1">{order.customer}</p>
                    <p className="text-sm text-gray-500 mt-1">{order.medicine} · {order.quantity} {t("units", "টি")}</p>
                    <p className="text-xs text-gray-400 mt-1">{order.date}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="mr-2">
                    <p className="text-xs text-gray-400">{t("Order total", "মোট মূল্য")}</p>
                    <p className="font-bold text-[#172D2A]">৳{order.total.toFixed(2)}</p>
                  </div>
                  <span className={`text-xs px-3 py-2 rounded-lg font-medium ${statusStyle(order.status)}`}>{t(order.status)}</span>
                  <label className="sr-only" htmlFor={`order-${order.id}-status`}>Update {order.id} status</label>
                  <select id={`order-${order.id}-status`} value={order.status} onChange={(event) => updateStatus(order.id, event.target.value as OrderStatus)} className="border border-gray-200 rounded-lg p-2 text-xs bg-white">
                    {statuses.map((status) => <option key={status} value={status}>{t(status)}</option>)}
                  </select>
                </div>
              </div>
            </article>
          ))}
          {filteredOrders.length === 0 && (
            <div className="text-center py-10 text-gray-400"><XCircle size={28} className="mx-auto mb-2" />{t("No orders match your search and filter.", "আপনার অনুসন্ধান ও ফিল্টারের সাথে কোনো অর্ডার মেলেনি।")}</div>
          )}
        </div>
      </section>
      <p className="text-xs text-gray-400">{t("Demo orders only. No real customers, payments, or deliveries are connected. Status changes reset when the page reloads.", "শুধুমাত্র ডেমো অর্ডার। কোনো বাস্তব গ্রাহক, পেমেন্ট বা ডেলিভারি সংযুক্ত নয়। পেজ রিলোড করলে পরিবর্তন রিসেট হবে।")}</p>
    </div>
  );
}
