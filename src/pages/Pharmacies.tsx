
import { useState } from "react";
import PharmacyStockAnimation from "../components/PharmacyStockAnimation";
import PatientSortBar, { type PatientSortKey } from "../components/PatientSortBar";
import { useLanguage } from "../context/LanguageContext";
import {
  Search,
  MapPin,
  Pill,
  ShoppingBag,
  CheckCircle,
  XCircle
} from "lucide-react";

const medicines = [
  {
    name: "Napa 500mg",
    generic: "Paracetamol",
    category: "Pain Relief",
    pharmacies: [
      { name: "Lazz Pharma", price: 12, stock: true, rating: 4.8, distanceKm: 0.8, isNew: false },
      { name: "Popular Pharmacy", price: 11, stock: true, rating: 4.6, distanceKm: 2.3, isNew: false },
      { name: "MediCare Pharmacy", price: 13, stock: false, rating: 4.9, distanceKm: 1.5, isNew: true }
    ]
  },
  {
    name: "Seclo 20mg",
    generic: "Omeprazole",
    category: "Gastric",
    pharmacies: [
      { name: "Lazz Pharma", price: 65, stock: true, rating: 4.8, distanceKm: 0.8, isNew: false },
      { name: "Popular Pharmacy", price: 61, stock: true, rating: 4.6, distanceKm: 2.3, isNew: false },
      { name: "MediCare Pharmacy", price: 66, stock: true, rating: 4.9, distanceKm: 1.5, isNew: true }
    ]
  },
  {
    name: "Napa Extend",
    generic: "Paracetamol",
    category: "Pain Relief",
    pharmacies: [
      { name: "Lazz Pharma", price: 25, stock: true, rating: 4.8, distanceKm: 0.8, isNew: false },
      { name: "Popular Pharmacy", price: 23, stock: false, rating: 4.6, distanceKm: 2.3, isNew: false },
      { name: "MediCare Pharmacy", price: 26, stock: true, rating: 4.9, distanceKm: 1.5, isNew: true }
    ]
  }
];

export default function Pharmacies() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<PatientSortKey>("default");

  const sortPharmacies = <T extends { price: number; distanceKm: number; rating: number }>(
    list: T[]
  ): T[] => {
    if (sortBy === "default") return list;
    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "distance") return a.distanceKm - b.distanceKm;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  };

  const filteredMedicines = medicines.filter((medicine) =>
    `${medicine.name} ${medicine.generic} ${medicine.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* 0. Top Animated Pharmacy Dispensary & Cold-Chain Banner */}
      <PharmacyStockAnimation />

      <div className="w-full space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-gray-500 font-medium">{t("Care Discovery")}</p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#172D2A] leading-tight">
              {t("Medicines & Pharmacies")}
            </h1>
          </div>
        </div>

        <div className="w-full bg-[#087F68] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-3.5">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold leading-tight">
              {t("Find your medicine")}
            </h2>
            <p className="text-green-100 text-xs sm:text-sm">
              {t("Search by medicine name or generic name.")}
            </p>
          </div>

          <div className="flex items-center gap-2.5 bg-white rounded-xl px-4 py-2.5 w-full md:max-w-md shrink-0">
            <Search size={18} className="text-gray-400 shrink-0" aria-hidden="true" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Example: Napa, Paracetamol...")}
              className="outline-none text-gray-800 text-xs sm:text-sm w-full"
            />
          </div>
        </div>
      </div>

      <section className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white border border-[#E7EFEB] rounded-2xl px-4 py-3">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-[#172D2A]">
              {t("Medicine price comparison")}
            </h2>
            <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-medium">
              <MapPin size={14} className="text-[#087F68]" />
              {t("Dhaka, Bangladesh")}
            </span>
          </div>
          <PatientSortBar
            value={sortBy}
            onChange={setSortBy}
            ariaLabel="Pharmacy comparison sort options"
          />
        </div>

        {filteredMedicines.length === 0 && (
          <div className="bg-white border border-[#E7EFEB] rounded-2xl p-6 text-center">
            <Pill size={30} className="mx-auto text-gray-400" />
            <p className="font-semibold mt-3">{t("No medicines found.", "কোনো ওষুধ পাওয়া যায়নি")}</p>
            <p className="text-sm text-gray-400 mt-1">
              {t("Try another medicine name.", "অন্য ওষুধের নাম দিয়ে খুঁজুন।")}
            </p>
          </div>
        )}

        {filteredMedicines.map((medicine) => (
          <div
            key={medicine.name}
            className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5"
          >
            <div className="flex items-center gap-3 mb-3.5">
              <div className="bg-[#E5F5EF] text-[#087F68] p-2.5 rounded-xl">
                <Pill size={20} />
              </div>

              <div>
                <h3 className="font-bold text-gray-800">
                  {medicine.name}
                </h3>
                <p className="text-sm text-gray-400">
                  {medicine.generic} · {t(medicine.category)}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {sortPharmacies(medicine.pharmacies).map((pharmacy) => (
                <div
                  key={pharmacy.name}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#EEF2F0] rounded-xl p-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm text-gray-800">
                        {pharmacy.name}
                      </p>
                      <span className="text-xs font-bold text-amber-600">
                        ★ {pharmacy.rating}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        · {pharmacy.distanceKm.toFixed(1)} km
                      </span>
                      {pharmacy.isNew && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E5F5EF] text-[#087F68]">
                          {t("New", "নতুন")}
                        </span>
                      )}
                    </div>

                    <div className={`flex items-center gap-1 text-xs mt-2 ${
                      pharmacy.stock ? "text-green-600" : "text-red-500"
                    }`}>
                      {pharmacy.stock
                        ? <CheckCircle size={14} />
                        : <XCircle size={14} />
                      }
                      {pharmacy.stock ? t("In stock (sample)", "মজুত আছে (নমুনা)") : t("Out of stock (sample)", "স্টক শেষ (নমুনা)")}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <p className="font-bold text-[#087F68]">
                      ৳{pharmacy.price}
                    </p>

                    <button
                      disabled={!pharmacy.stock}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[#E5F5EF] text-[#087F68] disabled:bg-gray-100 disabled:text-gray-400"
                    >
                      <ShoppingBag size={16} />
                      {t("Select", "নির্বাচন করুন")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
