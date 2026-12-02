
import { Link } from "react-router-dom";
import {
  Pill,
  Package,
  AlertTriangle,
  TrendingUp,
  Search,
  Plus,
  ArrowUpRight,
  Clock
} from "lucide-react";
import { useState } from "react";
import PharmacyDispenseAnimation from "../components/PharmacyDispenseAnimation";
import { useLanguage } from "../context/LanguageContext";

const initialInventory = [
  {
    name: "Napa 500mg",
    category: "Pain Relief",
    stock: 120,
    price: 12,
    status: "In Stock"
  },
  {
    name: "Seclo 20mg",
    category: "Gastric",
    stock: 8,
    price: 65,
    status: "Low Stock"
  },
  {
    name: "Ace 500mg",
    category: "Pain Relief",
    stock: 0,
    price: 10,
    status: "Out of Stock"
  },
  {
    name: "Napa Extend",
    category: "Pain Relief",
    stock: 45,
    price: 25,
    status: "In Stock"
  },
  {
    name: "Monas 10mg",
    category: "Allergy",
    stock: 5,
    price: 15,
    status: "Low Stock"
  }
];

export default function PharmacyDashboard() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");

  const inventory = initialInventory.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = initialInventory.filter(
    (item) => item.stock > 0 && item.stock <= 10
  ).length;

  const outOfStock = initialInventory.filter(
    (item) => item.stock === 0
  ).length;

  return (
    <div className="space-y-4">
      {/* 1 & 2. LEFT HALF ANIMATION + RIGHT HALF 2x2 KPI BUTTONS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
                <span>{t("MediCare Pharmacy")}</span>
                <span>•</span>
                <span className="text-[#087F68] font-bold">{t("Dhanmondi, Dhaka")}</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-[#172D2A] mt-0.5 leading-tight">
                {t("Pharmacy Dashboard")}
              </h1>
            </div>

            <Link
              to="/pharmacy/inventory"
              className="inline-flex items-center justify-center gap-1.5 bg-[#087F68] hover:bg-[#066855] text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition shadow-xs shrink-0"
            >
              <Plus size={15} aria-hidden="true" />
              <span>{t("Add Medicine")}</span>
            </Link>
          </div>

          <PharmacyDispenseAnimation />
        </div>

        <div className="grid grid-cols-2 gap-3 h-full">
          {[
            {
              to: "/pharmacy/inventory",
              label: t("Products"),
              value: initialInventory.length,
              icon: Package,
              iconClass: "bg-emerald-50 text-[#087F68]",
              valueClass: "text-[#172D2A]",
            },
            {
              to: "/pharmacy/inventory",
              label: t("Sample Units"),
              value: 178,
              icon: Pill,
              iconClass: "bg-blue-50 text-blue-600",
              valueClass: "text-[#172D2A]",
            },
            {
              to: "/pharmacy/restock",
              label: t("Low Stock"),
              value: lowStock,
              icon: AlertTriangle,
              iconClass: "bg-orange-50 text-orange-600",
              valueClass: "text-orange-600",
            },
            {
              to: "/pharmacy/restock",
              label: t("Out of Stock"),
              value: outOfStock,
              icon: TrendingUp,
              iconClass: "bg-rose-50 text-rose-600",
              valueClass: "text-rose-600",
            },
          ].map(({ to, label, value, icon: Icon, iconClass, valueClass }) => (
            <Link
              key={label}
              to={to}
              className="bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 rounded-2xl px-4 py-3 shadow-xs hover:shadow-sm flex items-center justify-between gap-2.5 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`p-2 rounded-xl shrink-0 ${iconClass}`}>
                  <Icon size={17} aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-gray-700 truncate">
                  {label}
                </span>
              </div>
              <h3 className={`text-2xl font-extrabold tabular-nums shrink-0 ${valueClass}`}>
                {value}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
          <h2 className="text-lg font-bold text-[#172D2A]">
            {t("Medicine Inventory")}
          </h2>

          <div className="flex items-center gap-2 bg-[#F5FAF8] border border-[#E7EFEB] rounded-xl px-3.5 py-2 sm:w-64">
            <Search size={16} className="text-gray-400 shrink-0" aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("Search medicine...")}
              className="bg-transparent outline-none text-xs sm:text-sm w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E7EFEB] text-xs text-gray-400">
                <th className="py-2.5 font-medium">{t("Medicine")}</th>
                <th className="py-2.5 font-medium">{t("Category")}</th>
                <th className="py-2.5 font-medium">{t("Stock")}</th>
                <th className="py-2.5 font-medium">{t("Price")}</th>
                <th className="py-2.5 font-medium">{t("Status")}</th>
              </tr>
            </thead>

            <tbody>
              {inventory.map((item) => (
                <tr key={item.name} className="border-b border-[#EEF2F0] last:border-b-0">
                  <td className="py-2.5 font-semibold text-sm text-gray-800">
                    {item.name}
                  </td>

                  <td className="py-2.5 text-sm text-gray-500">
                    {t(item.category)}
                  </td>

                  <td className="py-2.5 text-sm text-gray-700">
                    {item.stock} {t("units")}
                  </td>

                  <td className="py-2.5 text-sm text-gray-700">
                    ৳{item.price}
                  </td>

                  <td className="py-2.5">
                    <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
                      item.status === "In Stock"
                        ? "bg-green-50 text-green-700"
                        : item.status === "Low Stock"
                        ? "bg-orange-50 text-orange-700"
                        : "bg-red-50 text-red-700"
                    }`}>
                      {t(item.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {inventory.length === 0 && (
            <p className="text-center text-gray-400 py-6 text-xs">
              {t("No medicines found.")}
            </p>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-orange-700">
              <AlertTriangle size={18} aria-hidden="true" />
              <h3 className="font-bold text-sm">{t("Low-stock alerts")}</h3>
            </div>
            <p className="text-xs text-orange-700 mt-1">
              {t(
                `${lowStock} products with 10 or fewer units remaining.`,
                `${lowStock}টি পণ্যের মজুত ১০ বা তার কম ইউনিটে নেমেছে।`
              )}
            </p>
          </div>

          <Link
            to="/pharmacy/inventory"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-orange-200 text-xs font-bold text-orange-800 hover:bg-orange-100 transition shrink-0"
          >
            <span>{t("Review inventory")}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-[#F5FAF8] border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[#087F68]">
              <Clock size={18} aria-hidden="true" />
              <h3 className="font-bold text-sm">{t("Recent activity")}</h3>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {t("Inventory updates appear here in real time.")}
            </p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#E7EFEB] text-[#087F68] shrink-0">
            {t("Synced", "সিঙ্কড")}
          </span>
        </div>
      </section>
    </div>
  );
}
