
import { useState } from "react";
import PharmacyStockAnimation from "../components/PharmacyStockAnimation";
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
      { name: "Lazz Pharma", price: 12, stock: true },
      { name: "Popular Pharmacy", price: 13, stock: true },
      { name: "MediCare Pharmacy", price: 11, stock: false }
    ]
  },
  {
    name: "Seclo 20mg",
    generic: "Omeprazole",
    category: "Gastric",
    pharmacies: [
      { name: "Lazz Pharma", price: 65, stock: true },
      { name: "Popular Pharmacy", price: 68, stock: true },
      { name: "MediCare Pharmacy", price: 63, stock: true }
    ]
  },
  {
    name: "Napa Extend",
    generic: "Paracetamol",
    category: "Pain Relief",
    pharmacies: [
      { name: "Lazz Pharma", price: 25, stock: true },
      { name: "Popular Pharmacy", price: 27, stock: false },
      { name: "MediCare Pharmacy", price: 24, stock: true }
    ]
  }
];

export default function Pharmacies() {
  const [search, setSearch] = useState("");

  const filteredMedicines = medicines.filter((medicine) =>
    `${medicine.name} ${medicine.generic} ${medicine.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-7">
      {/* 0. Top Animated Pharmacy Dispensary & Cold-Chain Banner */}
      <PharmacyStockAnimation />

      <div>
        <p className="text-sm text-gray-500">Care Discovery</p>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">
          Medicines & Pharmacies
        </h1>
        <p className="text-gray-500 mt-2">
          Search medicines and compare example pharmacy prices.
        </p>
      </div>

      <div className="bg-[#087F68] rounded-2xl p-7 text-white">
        <h2 className="text-2xl font-bold">
          Find your medicine
        </h2>
        <p className="text-green-100 text-sm mt-2">
          Search by medicine name or generic name.
        </p>

        <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 mt-5 max-w-xl">
          <Search size={20} className="text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Example: Napa, Paracetamol..."
            className="outline-none text-gray-800 text-sm w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-500">
        <MapPin size={17} className="text-[#087F68]" />
        Dhaka, Bangladesh
      </div>

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#172D2A]">
            Medicine price comparison
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Fictional prices and stock for UI demonstration only.
          </p>
        </div>

        {filteredMedicines.length === 0 && (
          <div className="bg-white border border-[#E7EFEB] rounded-2xl p-8 text-center">
            <Pill size={30} className="mx-auto text-gray-400" />
            <p className="font-semibold mt-3">No medicines found</p>
            <p className="text-sm text-gray-400 mt-1">
              Try another medicine name.
            </p>
          </div>
        )}

        {filteredMedicines.map((medicine) => (
          <div
            key={medicine.name}
            className="bg-white border border-[#E7EFEB] rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl">
                <Pill size={22} />
              </div>

              <div>
                <h3 className="font-bold text-gray-800">
                  {medicine.name}
                </h3>
                <p className="text-sm text-gray-400">
                  {medicine.generic} · {medicine.category}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {medicine.pharmacies.map((pharmacy) => (
                <div
                  key={pharmacy.name}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#EEF2F0] rounded-xl p-4"
                >
                  <div>
                    <p className="font-semibold text-sm text-gray-800">
                      {pharmacy.name}
                    </p>

                    <div className={`flex items-center gap-1 text-xs mt-2 ${
                      pharmacy.stock ? "text-green-600" : "text-red-500"
                    }`}>
                      {pharmacy.stock
                        ? <CheckCircle size={14} />
                        : <XCircle size={14} />
                      }
                      {pharmacy.stock ? "In stock (sample)" : "Out of stock (sample)"}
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
                      Select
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
