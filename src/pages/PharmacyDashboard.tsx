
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
    <div className="space-y-7">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">{t("Pharmacy Management")}</p>
          <h1 className="text-3xl font-bold text-[#172D2A] mt-1">
            {t("Pharmacy Dashboard")}
          </h1>
          <p className="text-gray-500 mt-2">
            {t("Monitor your medicine inventory and stock levels.")}
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 bg-[#087F68] text-white px-5 py-3 rounded-xl text-sm font-semibold">
          <Plus size={18} />
          {t("Add Medicine")}
        </button>
      </div>

      {/* Automated Medicine Dispensing & Packing Animation */}
      <PharmacyDispenseAnimation />

      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-400">{t("Pharmacy account")}</p>
          <h2 className="font-bold text-lg mt-1">{t("MediCare Pharmacy")}</h2>
          <p className="text-xs text-gray-400 mt-1">
            {t("Dhanmondi, Dhaka · Demo account")}
          </p>
        </div>

        <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl">
          <Pill size={25} />
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <Package className="text-[#087F68]" size={23} />
          <h3 className="text-3xl font-bold mt-4">
            {initialInventory.length}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{t("Medicine products")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <Pill className="text-blue-600" size={23} />
          <h3 className="text-3xl font-bold mt-4">178</h3>
          <p className="text-sm text-gray-500 mt-1">{t("Total sample units")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <AlertTriangle className="text-orange-500" size={23} />
          <h3 className="text-3xl font-bold mt-4">{lowStock}</h3>
          <p className="text-sm text-gray-500 mt-1">{t("Low-stock products")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <TrendingUp className="text-red-500" size={23} />
          <h3 className="text-3xl font-bold mt-4">{outOfStock}</h3>
          <p className="text-sm text-gray-500 mt-1">{t("Out-of-stock products")}</p>
        </div>

      </section>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-6">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#172D2A]">
              {t("Medicine Inventory")}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {t("Example inventory for demonstration.")}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-3 sm:w-64">
            <Search size={18} className="text-gray-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("Search medicine...")}
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E7EFEB] text-xs text-gray-400">
                <th className="py-4 font-medium">{t("Medicine")}</th>
                <th className="py-4 font-medium">{t("Category")}</th>
                <th className="py-4 font-medium">{t("Stock")}</th>
                <th className="py-4 font-medium">{t("Price")}</th>
                <th className="py-4 font-medium">{t("Status")}</th>
              </tr>
            </thead>

            <tbody>
              {inventory.map((item) => (
                <tr key={item.name} className="border-b border-[#EEF2F0]">
                  <td className="py-4 font-semibold text-sm text-gray-800">
                    {item.name}
                  </td>

                  <td className="py-4 text-sm text-gray-500">
                    {t(item.category)}
                  </td>

                  <td className="py-4 text-sm text-gray-700">
                    {item.stock} {t("units")}
                  </td>

                  <td className="py-4 text-sm text-gray-700">
                    ৳{item.price}
                  </td>

                  <td className="py-4">
                    <span className={`text-xs px-3 py-2 rounded-lg ${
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
            <p className="text-center text-gray-400 py-8">
              {t("No medicines found.")}
            </p>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-orange-700">
            <AlertTriangle size={20} />
            <h3 className="font-bold">{t("Low-stock alerts")}</h3>
          </div>

          <p className="text-sm text-orange-700 mt-3">
            {t(
              `You have ${lowStock} products with 10 or fewer units remaining. Review these items before they run out.`,
              `আপনার ${lowStock}টি পণ্যের মজুত ১০ বা তার কম ইউনিটে নেমেছে। শেষ হওয়ার আগেই এগুলো যাচাই করুন।`
            )}
          </p>

          <button className="flex items-center gap-2 text-sm font-semibold text-orange-800 mt-5">
            {t("Review inventory")}
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="bg-[#F5FAF8] border border-[#E7EFEB] rounded-2xl p-6">
          <div className="flex items-center gap-2 text-[#087F68]">
            <Clock size={20} />
            <h3 className="font-bold">{t("Recent activity")}</h3>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            {t("Your inventory activity will appear here when stock is updated.")}
          </p>

          <p className="text-xs text-gray-400 mt-4">
            {t("Demo activity feed · No real transactions")}
          </p>
        </div>

      </section>

    </div>
  );
}
