import { useMemo, useState, type FormEvent } from "react";
import PharmacyInventoryAnimation from "../components/PharmacyInventoryAnimation";
import { useLanguage } from "../context/LanguageContext";
import { Package, Pencil, Plus, Search, Trash2, X } from "lucide-react";

type Medicine = {
  id: number;
  name: string;
  category: string;
  stock: number;
  price: number;
};

type StockFilter = "All" | "In Stock" | "Low Stock" | "Out of Stock";

const initialMedicines: Medicine[] = [
  { id: 1, name: "Napa 500mg", category: "Pain Relief", stock: 120, price: 12 },
  { id: 2, name: "Seclo 20mg", category: "Gastric", stock: 8, price: 65 },
  { id: 3, name: "Ace 500mg", category: "Pain Relief", stock: 0, price: 10 },
  { id: 4, name: "Napa Extend", category: "Pain Relief", stock: 45, price: 25 },
  { id: 5, name: "Monas 10mg", category: "Allergy", stock: 5, price: 15 },
];

function getStockStatus(stock: number): Exclude<StockFilter, "All"> {
  if (stock === 0) return "Out of Stock";
  if (stock <= 10) return "Low Stock";
  return "In Stock";
}

export default function MedicineInventory() {
  const { t } = useLanguage();
  const [medicines, setMedicines] = useState(initialMedicines);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StockFilter>("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("0");
  const [price, setPrice] = useState("0");

  const filteredMedicines = useMemo(() => {
    const query = search.trim().toLowerCase();
    return medicines.filter((medicine) => {
      const matchesSearch = `${medicine.name} ${medicine.category}`.toLowerCase().includes(query);
      return matchesSearch && (filter === "All" || getStockStatus(medicine.stock) === filter);
    });
  }, [medicines, search, filter]);

  function resetForm() {
    setName("");
    setCategory("");
    setStock("0");
    setPrice("0");
    setEditingId(null);
    setShowForm(false);
  }

  function saveMedicine(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const medicine: Medicine = {
      id: editingId ?? Date.now(),
      name: name.trim(),
      category: category.trim(),
      stock: Number(stock),
      price: Number(price),
    };

    if (editingId !== null) {
      setMedicines((current) => current.map((item) => item.id === editingId ? medicine : item));
    } else {
      setMedicines((current) => [...current, medicine]);
    }
    resetForm();
  }

  function editMedicine(medicine: Medicine) {
    setEditingId(medicine.id);
    setName(medicine.name);
    setCategory(medicine.category);
    setStock(String(medicine.stock));
    setPrice(String(medicine.price));
    setShowForm(true);
  }

  function deleteMedicine(id: number) {
    if (window.confirm(t("Are you sure you want to delete this medicine?", "আপনি কি নিশ্চিত যে এই ওষুধটি মুছে ফেলতে চান?"))) {
      setMedicines((current) => current.filter((item) => item.id !== id));
    }
  }

  const stats = [
    { label: "Total Products", value: medicines.length },
    { label: "Low Stock", value: medicines.filter((item) => item.stock > 0 && item.stock <= 10).length },
    { label: "Out of Stock", value: medicines.filter((item) => item.stock === 0).length },
  ];

  return (
    <div className="space-y-6">
      {/* 0. Top Animated Medicine Inventory Banner */}
      <PharmacyInventoryAnimation />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">{t("Pharmacy Management")}</p>
          <h1 className="text-3xl font-bold text-[#172D2A] mt-1">{t("Medicine Inventory")}</h1>
          <p className="text-gray-500 mt-2">{t("Manage your medicine products and stock levels.")}</p>
        </div>
        <button
          type="button"
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center justify-center gap-2 bg-[#087F68] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#066b58]"
        >
          <Plus size={18} /> {t("Add Medicine")}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
            <Package className="text-[#087F68]" size={22} />
            <p className="text-3xl font-bold mt-3">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{t(stat.label)}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <section className="bg-white border border-[#E7EFEB] rounded-2xl p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-[#172D2A]">{editingId !== null ? t("Edit Medicine", "ওষুধ সম্পাদনা") : t("Add New Medicine", "নতুন ওষুধ যোগ করুন")}</h2>
            <button type="button" onClick={resetForm} aria-label="Close form" className="p-2 rounded-lg hover:bg-gray-100"><X size={20} /></button>
          </div>
          <form onSubmit={saveMedicine} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Medicine name", "ওষুধের নাম")}
              <input required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder={t("e.g. Napa 500mg", "যেমন: Napa 500mg")} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Category", "ধরন")}
              <input required maxLength={60} value={category} onChange={(event) => setCategory(event.target.value)} placeholder={t("e.g. Pain Relief", "যেমন: ব্যথানাশক")} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Stock quantity", "মজুতের পরিমাণ")}
              <input required type="number" min="0" step="1" value={stock} onChange={(event) => setStock(event.target.value)} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Price (৳)", "মূল্য (৳)")}
              <input required type="number" min="0" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="bg-[#087F68] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#066b58]">{editingId !== null ? t("Save Changes", "পরিবর্তন সংরক্ষণ") : t("Add Medicine", "ওষুধ যোগ করুন")}</button>
              <button type="button" onClick={resetForm} className="bg-gray-100 px-5 py-3 rounded-xl font-semibold hover:bg-gray-200">{t("Cancel", "বাতিল")}</button>
            </div>
          </form>
        </section>
      )}

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
        <div className="flex flex-col md:flex-row gap-3 justify-between mb-5">
          <label className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-3 flex-1">
            <Search size={18} className="text-gray-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Search medicine or category...", "ওষুধ বা ধরন খুঁজুন...")} className="bg-transparent outline-none text-sm w-full" />
          </label>
          <label className="sr-only" htmlFor="stock-filter">{t("Filter by stock status", "মজুতের অবস্থা অনুযায়ী ফিল্টার")}</label>
          <select id="stock-filter" value={filter} onChange={(event) => setFilter(event.target.value as StockFilter)} className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white">
            <option value="All">{t("All", "সব")}</option>
            <option value="In Stock">{t("In Stock", "মজুত আছে")}</option>
            <option value="Low Stock">{t("Low Stock", "কম মজুত")}</option>
            <option value="Out of Stock">{t("Out of Stock", "মজুত শেষ")}</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead><tr className="border-b border-[#E7EFEB] text-xs text-gray-400">
              <th className="py-4">{t("Medicine", "ওষুধ")}</th><th className="py-4">{t("Category", "ধরন")}</th><th className="py-4">{t("Stock", "মজুত")}</th><th className="py-4">{t("Price", "মূল্য")}</th><th className="py-4">{t("Status", "অবস্থা")}</th><th className="py-4">{t("Actions", "কার্যক্রম")}</th>
            </tr></thead>
            <tbody>
              {filteredMedicines.map((medicine) => {
                const status = getStockStatus(medicine.stock);
                return <tr key={medicine.id} className="border-b border-gray-100">
                  <td className="py-4 font-semibold text-sm text-gray-800">{medicine.name}</td>
                  <td className="py-4 text-sm text-gray-500">{t(medicine.category)}</td>
                  <td className="py-4 text-sm">{medicine.stock} {t("units", "টি")}</td>
                  <td className="py-4 text-sm">৳{medicine.price.toFixed(2)}</td>
                  <td className="py-4"><span className={`text-xs px-3 py-2 rounded-lg ${status === "In Stock" ? "bg-green-50 text-green-700" : status === "Low Stock" ? "bg-orange-50 text-orange-700" : "bg-red-50 text-red-700"}`}>{t(status)}</span></td>
                  <td className="py-4"><div className="flex gap-3">
                    <button type="button" onClick={() => editMedicine(medicine)} className="text-blue-600 hover:text-blue-800" aria-label={`Edit ${medicine.name}`}><Pencil size={17} /></button>
                    <button type="button" onClick={() => deleteMedicine(medicine.id)} className="text-red-500 hover:text-red-700" aria-label={`Delete ${medicine.name}`}><Trash2 size={17} /></button>
                  </div></td>
                </tr>;
              })}
            </tbody>
          </table>
          {filteredMedicines.length === 0 && <p className="text-center text-gray-400 py-8">{t("No medicines match your search and filter.", "আপনার অনুসন্ধান ও ফিল্টারের সাথে কোনো ওষুধ মেলেনি।")}</p>}
        </div>
      </section>
      <p className="text-xs text-gray-400">{t("Demo inventory only. Changes are temporary and reset when the page reloads.", "শুধুমাত্র ডেমো ইনভেন্টরি। পেজ রিলোড করলে পরিবর্তনগুলো রিসেট হয়ে যাবে।")}</p>
    </div>
  );
}
