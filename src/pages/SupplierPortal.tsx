import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PortalNavigation from "../components/PortalNavigation";
import MobileNavigation from "../components/MobileNavigation";
import logo from "../assets/Logo.jpg";
import { useLanguage } from "../context/LanguageContext";
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Package,
  Pill,
  Search,
  Truck,
  XCircle,
} from "lucide-react";

type RequestStatus = "Pending" | "Accepted" | "Rejected";
type SupplyRequest = {
  id: number;
  pharmacy: string;
  location: string;
  medicine: string;
  quantity: number;
  date: string;
  status: RequestStatus;
};

const initialRequests: SupplyRequest[] = [
  { id: 1, pharmacy: "MediCare Pharmacy", location: "Dhanmondi, Dhaka", medicine: "Napa 500mg", quantity: 200, date: "Nov 28, 2026", status: "Pending" },
  { id: 2, pharmacy: "Popular Pharmacy", location: "Mirpur, Dhaka", medicine: "Seclo 20mg", quantity: 100, date: "Nov 27, 2026", status: "Pending" },
  { id: 3, pharmacy: "City Pharmacy", location: "Uttara, Dhaka", medicine: "Ace 500mg", quantity: 150, date: "Nov 26, 2026", status: "Accepted" },
  { id: 4, pharmacy: "Care Point Pharmacy", location: "Mohammadpur, Dhaka", medicine: "Monas 10mg", quantity: 80, date: "Nov 25, 2026", status: "Rejected" },
];

const supplierProducts = [
  { name: "Napa 500mg", category: "Pain Relief", stock: 1500 },
  { name: "Seclo 20mg", category: "Gastric", stock: 800 },
  { name: "Ace 500mg", category: "Pain Relief", stock: 1200 },
  { name: "Napa Extend", category: "Pain Relief", stock: 600 },
];

function statusStyle(status: RequestStatus) {
  if (status === "Accepted") return "bg-green-50 text-green-700";
  if (status === "Rejected") return "bg-red-50 text-red-700";
  return "bg-orange-50 text-orange-700";
}

export default function SupplierPortal() {
  const { t } = useLanguage();
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");

  const pending = requests.filter((request) => request.status === "Pending").length;
  const accepted = requests.filter((request) => request.status === "Accepted").length;
  const rejected = requests.filter((request) => request.status === "Rejected").length;

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return requests.filter((request) => `${request.pharmacy} ${request.medicine} ${request.location}`.toLowerCase().includes(query));
  }, [requests, search]);

  function updateRequest(id: number, status: RequestStatus) {
    setRequests((current) => current.map((request) => request.id === id ? { ...request, status } : request));
  }

  const summary = [
    { label: "Pending Requests", value: pending, icon: Clock },
    { label: "Accepted Requests", value: accepted, icon: CheckCircle2 },
    { label: "Rejected Requests", value: rejected, icon: XCircle },
  ];

  return (
    <div className="min-h-screen bg-[#F5FAF8]">
      <header className="bg-white border-b border-[#E7EFEB] px-5 md:px-8 py-4">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition cursor-pointer" title={t("Go to initial page", "শুরুর পেজে যান")}>
            <img src={logo} alt="Shusrusha logo" className="h-20 w-40 rounded-xl object-contain object-left" />
          </Link>
        </div>
      </header>
      <PortalNavigation />

      <main className="p-5 pb-24 md:p-8 md:pb-8 max-w-[1600px] mx-auto space-y-7">
        <div>
          <p className="text-sm text-gray-500">{t("B2B Supply Chain")}</p>
          <h2 className="text-3xl font-bold text-[#172D2A] mt-1">{t("Supplier Dashboard")}</h2>
          <p className="text-gray-500 mt-2">{t("Manage pharmacy requests and monitor your medicine supply.", "ফার্মেসির অনুরোধ পরিচালনা করুন এবং ওষুধ সরবরাহ পর্যবেক্ষণ করুন।")}</p>
        </div>

        <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400">{t("Supplier account", "সরবরাহকারী অ্যাকাউন্ট")}</p>
            <h3 className="text-xl font-bold mt-1 text-[#172D2A]">HealthCare Distributors</h3>
            <p className="text-xs text-gray-400 mt-1">{t("Dhaka, Bangladesh · Demo account", "ঢাকা, বাংলাদেশ · ডেমো অ্যাকাউন্ট")}</p>
          </div>
          <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl"><Truck size={25} /></div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {summary.map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
              <Icon size={23} className="text-[#087F68]" />
              <h3 className="text-3xl font-bold mt-4">{value}</h3>
              <p className="text-sm text-gray-500 mt-1">{t(label)}</p>
            </div>
          ))}
        </section>

        <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#172D2A]">{t("Incoming Pharmacy Requests", "আগত ফার্মেসি অনুরোধ")}</h2>
              <p className="text-sm text-gray-400 mt-1">{t("Review and respond to medicine requests.", "ওষুধের অনুরোধ পর্যালোচনা করুন এবং সাড়া দিন।")}</p>
            </div>
            <label className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-3 sm:w-72">
              <Search size={18} className="text-gray-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Search pharmacy or medicine...", "ফার্মেসি বা ওষুধ খুঁজুন...")} className="bg-transparent outline-none text-sm w-full" />
            </label>
          </div>
          <div className="space-y-3">
            {filteredRequests.map((request) => (
              <article key={request.id} className="border border-[#E7EFEB] rounded-xl p-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl h-fit"><ClipboardList size={22} /></div>
                    <div>
                      <h3 className="font-bold text-[#172D2A]">{request.medicine}</h3>
                      <p className="text-sm text-gray-600 mt-1">{request.pharmacy}</p>
                      <p className="text-xs text-gray-400 mt-1">{request.location}</p>
                      <p className="text-xs text-gray-400 mt-1">{request.quantity} {t("units", "টি")} · {request.date}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs px-3 py-2 rounded-lg font-medium ${statusStyle(request.status)}`}>{t(request.status)}</span>
                    {request.status === "Pending" && <>
                      <button type="button" onClick={() => updateRequest(request.id, "Accepted")} className="bg-[#087F68] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#066b58]">{t("Accept", "গ্রহণ")}</button>
                      <button type="button" onClick={() => updateRequest(request.id, "Rejected")} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-xs font-semibold hover:bg-red-100">{t("Reject", "প্রত্যাখ্যান")}</button>
                    </>}
                  </div>
                </div>
              </article>
            ))}
            {filteredRequests.length === 0 && <p className="text-center text-gray-400 py-8">{t("No requests match your search.", "আপনার অনুসন্ধানের সাথে কোনো অনুরোধ মেলেনি।")}</p>}
          </div>
        </section>

        <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[#E5F5EF] text-[#087F68] p-2.5 rounded-xl"><Package size={22} /></div>
            <div>
              <h2 className="text-xl font-bold text-[#172D2A]">{t("Medicine Catalogue", "ওষুধের তালিকা")}</h2>
              <p className="text-sm text-gray-400">{t("Example products available from this supplier.", "এই সরবরাহকারীর কাছে উপলব্ধ নমুনা পণ্য।")}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supplierProducts.map((product) => (
              <article key={product.name} className="border border-[#E7EFEB] rounded-xl p-4">
                <div className="bg-[#E5F5EF] text-[#087F68] w-10 h-10 rounded-xl flex items-center justify-center mb-3"><Pill size={20} /></div>
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{t(product.category)}</p>
                <p className="text-sm font-semibold text-[#087F68] mt-3">{product.stock.toLocaleString()} {t("units available", "টি উপলব্ধ")}</p>
              </article>
            ))}
          </div>
        </section>

        <p className="text-xs text-gray-400">{t("Demo supplier data only. Decisions are not shared with pharmacy accounts, and no real requests are processed. Changes reset when the page reloads.", "শুধুমাত্র ডেমো সরবরাহকারী তথ্য। পেজ রিলোড করলে পরিবর্তনগুলো রিসেট হয়ে যাবে।")}</p>
      </main>
      <MobileNavigation />
    </div>
  );
}
