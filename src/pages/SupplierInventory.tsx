import { useMemo, useState, type FormEvent } from "react";
import SupplierWarehouseInventoryAnimation from "../components/SupplierWarehouseInventoryAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  AlertTriangle,
  Boxes,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

type StockStatus = "Plentiful" | "Adequate" | "Low Buffer";

type WholesaleProduct = {
  id: number;
  name: string;
  generic: string;
  category: string;
  manufacturer: string;
  stockCartons: number;
  unitsPerCarton: number;
  wholesalePrice: number;
  moq: number;
  status: StockStatus;
};

const initialInventory: WholesaleProduct[] = [
  {
    id: 1,
    name: "Napa 500mg",
    generic: "Paracetamol",
    category: "Pain Relief",
    manufacturer: "Beximco Pharmaceuticals",
    stockCartons: 1500,
    unitsPerCarton: 100,
    wholesalePrice: 12,
    moq: 50,
    status: "Plentiful",
  },
  {
    id: 2,
    name: "Normal Saline 1000ml",
    generic: "0.9% Sodium Chloride IV",
    category: "Infusion & Fluids",
    manufacturer: "Beximco Infusions Ltd.",
    stockCartons: 240,
    unitsPerCarton: 20,
    wholesalePrice: 70,
    moq: 20,
    status: "Low Buffer",
  },
  {
    id: 3,
    name: "Seclo 20mg",
    generic: "Omeprazole",
    category: "Gastric",
    manufacturer: "Square Pharmaceuticals",
    stockCartons: 800,
    unitsPerCarton: 50,
    wholesalePrice: 65,
    moq: 25,
    status: "Adequate",
  },
  {
    id: 4,
    name: "Ace 500mg",
    generic: "Paracetamol",
    category: "Pain Relief",
    manufacturer: "Square Pharmaceuticals",
    stockCartons: 1200,
    unitsPerCarton: 100,
    wholesalePrice: 10,
    moq: 50,
    status: "Plentiful",
  },
  {
    id: 5,
    name: "Monas 10mg",
    generic: "Montelukast",
    category: "Respiratory",
    manufacturer: "Incepta Pharmaceuticals",
    stockCartons: 120,
    unitsPerCarton: 30,
    wholesalePrice: 15,
    moq: 15,
    status: "Low Buffer",
  },
  {
    id: 6,
    name: "Napa Extend 665mg",
    generic: "Paracetamol Modified Release",
    category: "Pain Relief",
    manufacturer: "Beximco Pharmaceuticals",
    stockCartons: 600,
    unitsPerCarton: 80,
    wholesalePrice: 25,
    moq: 20,
    status: "Adequate",
  },
  {
    id: 7,
    name: "Ciprocin 500mg",
    generic: "Ciprofloxacin",
    category: "Antibiotics",
    manufacturer: "Square Pharmaceuticals",
    stockCartons: 450,
    unitsPerCarton: 40,
    wholesalePrice: 140,
    moq: 10,
    status: "Adequate",
  },
  {
    id: 8,
    name: "Oral Rehydration Salts (ORS)",
    generic: "Electrolyte Formula",
    category: "Infusion & Fluids",
    manufacturer: "SMC Enterprise Ltd.",
    stockCartons: 2100,
    unitsPerCarton: 200,
    wholesalePrice: 6,
    moq: 100,
    status: "Plentiful",
  },
];

const categories = [
  "All",
  "Pain Relief",
  "Gastric",
  "Infusion & Fluids",
  "Respiratory",
  "Antibiotics",
] as const;

export default function SupplierInventory() {
  const { t } = useLanguage();
  const [inventory, setInventory] = useState<WholesaleProduct[]>(initialInventory);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [generic, setGeneric] = useState("");
  const [category, setCategory] = useState("Pain Relief");
  const [manufacturer, setManufacturer] = useState("Square Pharmaceuticals");
  const [stockCartons, setStockCartons] = useState("100");
  const [wholesalePrice, setWholesalePrice] = useState("15");
  const [moq, setMoq] = useState("20");

  const filteredInventory = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inventory.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(q) ||
        item.generic.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [inventory, search, categoryFilter]);

  function resetForm() {
    setName("");
    setGeneric("");
    setCategory("Pain Relief");
    setManufacturer("Square Pharmaceuticals");
    setStockCartons("100");
    setWholesalePrice("15");
    setMoq("20");
    setEditingId(null);
    setShowModal(false);
  }

  function handleSave(e: FormEvent) {
    e.preventDefault();
    const stock = Number(stockCartons) || 0;
    const status: StockStatus =
      stock > 500 ? "Plentiful" : stock > 200 ? "Adequate" : "Low Buffer";

    if (editingId) {
      setInventory((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: name.trim(),
                generic: generic.trim(),
                category,
                manufacturer,
                stockCartons: stock,
                wholesalePrice: Number(wholesalePrice) || 0,
                moq: Number(moq) || 10,
                status,
              }
            : item
        )
      );
    } else {
      const newItem: WholesaleProduct = {
        id: Date.now(),
        name: name.trim(),
        generic: generic.trim(),
        category,
        manufacturer,
        stockCartons: stock,
        unitsPerCarton: 50,
        wholesalePrice: Number(wholesalePrice) || 0,
        moq: Number(moq) || 10,
        status,
      };
      setInventory((prev) => [newItem, ...prev]);
    }
    resetForm();
  }

  function handleEdit(item: WholesaleProduct) {
    setEditingId(item.id);
    setName(item.name);
    setGeneric(item.generic);
    setCategory(item.category);
    setManufacturer(item.manufacturer);
    setStockCartons(item.stockCartons.toString());
    setWholesalePrice(item.wholesalePrice.toString());
    setMoq(item.moq.toString());
    setShowModal(true);
  }

  function handleDelete(id: number) {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  }

  const totalSKUs = inventory.length;
  const lowBufferCount = inventory.filter((i) => i.status === "Low Buffer").length;

  return (
    <div className="space-y-4">
      {/* Top Animated Depot Banner with Merged Add SKU Action */}
      <SupplierWarehouseInventoryAnimation>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="font-semibold text-[#172D2A]">{t("Warehouse Operations", "গুদাম পরিচালনা")}</span>
            <span className="text-gray-300">·</span>
            <span className="font-semibold text-[#087F68]">
              {totalSKUs} {t("SKUs")}
            </span>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066352] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition self-start sm:self-auto shadow-sm"
          >
            <Plus size={15} />
            <span>{t("Add Bulk SKU", "নতুন পাইকারি পণ্য")}</span>
          </button>
        </div>
      </SupplierWarehouseInventoryAnimation>

      {/* Compact Single-Line KPI Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-[#E5F5EF] rounded-xl text-[#087F68] flex items-center justify-center shrink-0">
              <Package size={18} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Active SKUs", "সক্রিয় SKU")}
            </span>
          </div>
          <span className="text-2xl font-bold text-[#172D2A] shrink-0">{totalSKUs}</span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-blue-50 rounded-xl text-blue-600 flex items-center justify-center shrink-0">
              <Boxes size={18} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Stock Cartons", "মোট মজুত কার্টন")}
            </span>
          </div>
          <span className="text-2xl font-bold text-[#172D2A] shrink-0">
            {inventory.reduce((sum, item) => sum + item.stockCartons, 0).toLocaleString()}
          </span>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-orange-50 rounded-xl text-orange-500 flex items-center justify-center shrink-0">
              <AlertTriangle size={18} />
            </div>
            <span className="text-xs font-medium text-gray-600 truncate">
              {t("Low Buffer Alerts", "কম বাফার সতর্কতা")}
            </span>
          </div>
          <span className="text-2xl font-bold text-orange-600 shrink-0">{lowBufferCount}</span>
        </div>
      </section>

      {/* Merged Filter, Search & Inventory Table Card */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#EEF2F0] flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  categoryFilter === cat
                    ? "bg-[#087F68] text-white shadow-sm"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {t(cat)}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="flex items-center gap-2 bg-[#F5FAF8] border border-[#EEF2F0] rounded-xl px-3 py-2 sm:w-72">
            <Search size={15} className="text-gray-400 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search by name, generic, or pharma...", "নাম, জেনেরিক বা কোম্পানি খুঁজুন...")}
              className="bg-transparent outline-none text-xs w-full text-gray-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5FAF8] border-b border-[#E7EFEB] text-gray-500 uppercase font-semibold">
              <tr>
                <th className="px-5 py-3">{t("Medicine & Generic", "ওষুধ ও জেনেরিক")}</th>
                <th className="px-4 py-3">{t("Manufacturer", "প্রস্তুতকারক")}</th>
                <th className="px-4 py-3">{t("Category", "ধরন")}</th>
                <th className="px-4 py-3">{t("Depot Stock", "ডিপো মজুত")}</th>
                <th className="px-4 py-3">{t("Wholesale Price", "পাইকারি মূল্য")}</th>
                <th className="px-4 py-3">MOQ</th>
                <th className="px-4 py-3 text-right">{t("Actions", "কার্যক্রম")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F0]">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/70 transition">
                  <td className="px-5 py-2.5">
                    <p className="font-bold text-[#172D2A] text-sm">{item.name}</p>
                    <p className="text-gray-400">{item.generic}</p>
                  </td>
                  <td className="px-4 py-2.5 font-medium text-gray-700">
                    {item.manufacturer}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-700 font-medium text-[11px]">
                      {t(item.category)}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">
                        {item.stockCartons.toLocaleString()} {t("cartons", "কার্টন")}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          item.status === "Plentiful"
                            ? "bg-green-50 text-green-700"
                            : item.status === "Adequate"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {item.status === "Plentiful" ? t("Plentiful", "পর্যাপ্ত") : item.status === "Adequate" ? t("Adequate", "স্বাভাবিক") : t("Low Buffer", "কম বাফার")}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-[#087F68]">
                    ৳{item.wholesalePrice} <span className="text-gray-400 font-normal">/ {t("unit", "ইউনিট")}</span>
                  </td>
                  <td className="px-4 py-2.5 text-gray-600 font-medium">
                    {item.moq} {t("boxes", "বক্স")}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
                        title={t("Edit product", "পণ্য সম্পাদনা")}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 rounded-lg text-red-400 hover:text-red-700 hover:bg-red-50 transition"
                        title={t("Remove product", "পণ্য সরান")}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog for Add / Edit */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#172D2A]">
                {editingId ? t("Edit Wholesale SKU", "পাইকারি SKU সম্পাদনা") : t("Add New Wholesale SKU", "নতুন পাইকারি SKU যোগ করুন")}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  {t("Medicine Brand Name", "ওষুধের ব্র্যান্ড নাম")}
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("e.g., Napa 500mg, Seclo 20mg", "যেমন: Napa 500mg, Seclo 20mg")}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  {t("Generic Composition", "জেনেরিক উপাদান")}
                </label>
                <input
                  required
                  value={generic}
                  onChange={(e) => setGeneric(e.target.value)}
                  placeholder={t("e.g., Paracetamol, Omeprazole", "যেমন: Paracetamol, Omeprazole")}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t("Category", "ধরন")}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68] bg-white"
                  >
                    {categories.filter((c) => c !== "All").map((c) => (
                      <option key={c} value={c}>{t(c)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t("Manufacturer", "প্রস্তুতকারক")}
                  </label>
                  <input
                    required
                    value={manufacturer}
                    onChange={(e) => setManufacturer(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t("Stock (Cartons)", "মজুত (কার্টন)")}
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={stockCartons}
                    onChange={(e) => setStockCartons(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t("Price (৳/unit)", "মূল্য (৳/ইউনিট)")}
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={wholesalePrice}
                    onChange={(e) => setWholesalePrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t("MOQ (Boxes)", "MOQ (বক্স)")}
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={moq}
                    onChange={(e) => setMoq(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#087F68]"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
                >
                  {t("Cancel", "বাতিল")}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066352] text-white font-semibold transition"
                >
                  {editingId ? t("Save Changes", "পরিবর্তন সংরক্ষণ") : t("Create SKU", "SKU তৈরি করুন")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
