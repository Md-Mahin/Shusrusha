import { useMemo, useState, type FormEvent } from "react";
import PharmacyRestockAnimation from "../components/PharmacyRestockAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  CheckCircle2,
  Clock,
  Package,
  Plus,
  Search,
  Truck,
  X,
  XCircle,
} from "lucide-react";

type RequestStatus = "Pending" | "Approved" | "Rejected" | "Delivered";
type RequestDirection = "Incoming" | "Outgoing";

type RestockRequest = {
  id: number;
  direction: RequestDirection;
  medicine: string;
  supplier: string;
  quantity: number;
  date: string;
  status: RequestStatus;
};

const initialRequests: RestockRequest[] = [
  { id: 1, direction: "Outgoing", medicine: "Napa 500mg", supplier: "City Medicine Wholesale", quantity: 200, date: "Nov 27, 2026", status: "Pending" },
  { id: 2, direction: "Incoming", medicine: "Seclo 20mg", supplier: "HealthCare Distributors", quantity: 100, date: "Nov 26, 2026", status: "Approved" },
  { id: 3, direction: "Outgoing", medicine: "Ace 500mg", supplier: "City Medicine Wholesale", quantity: 150, date: "Nov 25, 2026", status: "Delivered" },
  { id: 4, direction: "Incoming", medicine: "Monas 10mg", supplier: "MediSupply Ltd.", quantity: 80, date: "Nov 24, 2026", status: "Rejected" },
];

const statuses: RequestStatus[] = ["Pending", "Approved", "Rejected", "Delivered"];

const COMPANY_CATALOG = [
  { company: "Square Pharma", medicine: "Napa 500mg", stock: 1500, price: 12 },
  { company: "Beximco Depot", medicine: "Seclo 20mg", stock: 800, price: 65 },
  { company: "Incepta Biotech", medicine: "Monas 10mg", stock: 500, price: 15 },
];

function statusStyle(status: RequestStatus) {
  switch (status) {
    case "Approved": return "bg-blue-50 text-blue-700";
    case "Rejected": return "bg-red-50 text-red-700";
    case "Delivered": return "bg-green-50 text-green-700";
    default: return "bg-orange-50 text-orange-700";
  }
}

export default function RestockRequests() {
  const { t } = useLanguage();
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [directionFilter, setDirectionFilter] = useState<"All" | RequestDirection>("All");
  const [showForm, setShowForm] = useState(false);
  const [medicine, setMedicine] = useState("");
  const [supplier, setSupplier] = useState("");
  const [quantity, setQuantity] = useState("50");

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return requests.filter((request) => {
      const matchesSearch = `${request.medicine} ${request.supplier}`.toLowerCase().includes(query);
      return matchesSearch && (directionFilter === "All" || request.direction === directionFilter);
    });
  }, [requests, search, directionFilter]);

  const counts: Record<RequestStatus, number> = {
    Pending: requests.filter((request) => request.status === "Pending").length,
    Approved: requests.filter((request) => request.status === "Approved").length,
    Rejected: requests.filter((request) => request.status === "Rejected").length,
    Delivered: requests.filter((request) => request.status === "Delivered").length,
  };

  function resetForm() {
    setMedicine("");
    setSupplier("");
    setQuantity("50");
    setShowForm(false);
  }

  function createRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newRequest: RestockRequest = {
      id: Date.now(),
      direction: "Outgoing",
      medicine: medicine.trim(),
      supplier: supplier.trim(),
      quantity: Number(quantity),
      date: new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date()),
      status: "Pending",
    };
    setRequests((current) => [newRequest, ...current]);
    resetForm();
  }

  function updateStatus(id: number, status: RequestStatus) {
    setRequests((current) => current.map((request) => request.id === id ? { ...request, status } : request));
  }

  const summary = [
    { label: "Pending", value: counts.Pending, icon: Clock },
    { label: "Approved", value: counts.Approved, icon: CheckCircle2 },
    { label: "Rejected", value: counts.Rejected, icon: XCircle },
    { label: "Delivered", value: counts.Delivered, icon: Truck },
  ];

  return (
    <div className="space-y-6">
      {/* 0. Top Animated B2B Restock & Replenishment Banner */}
      <PharmacyRestockAnimation />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">{t("B2B Supply Chain")}</p>
          <h1 className="text-3xl font-bold text-[#172D2A] mt-1">{t("Restock Requests")}</h1>
          <p className="text-gray-500 mt-2">{t("Request medicines and monitor replenishment progress.", "ওষুধের অর্ডার দিন এবং সরবরাহের অগ্রগতি দেখুন।")}</p>
        </div>
        <button type="button" onClick={() => setShowForm(true)} className="flex items-center justify-center gap-2 bg-[#087F68] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#066b58]">
          <Plus size={18} /> {t("New Request")}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summary.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
            <Icon size={22} className="text-[#087F68]" />
            <p className="text-3xl font-bold mt-3">{value}</p>
            <p className="text-sm text-gray-500 mt-1">{t(label)}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <section className="bg-white border border-[#E7EFEB] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#172D2A]">{t("Create Restock Request", "রিস্টক অনুরোধ তৈরি করুন")}</h2>
              <p className="text-sm text-gray-500 mt-1">{t("This creates an outgoing demo request with Pending status.", "এটি অপেক্ষমাণ অবস্থায় একটি আউটগোয়িং ডেমো অনুরোধ তৈরি করবে।")}</p>
            </div>
            <button type="button" onClick={resetForm} aria-label="Close form" className="p-2 rounded-lg hover:bg-gray-100"><X size={20} /></button>
          </div>
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">
              {t("Quick-pick from live company stock & wholesale price:", "সরবরাহকারীর মজুত ও পাইকারি মূল্য দেখে নির্বাচন করুন:")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {COMPANY_CATALOG.map((item) => (
                <button
                  key={`${item.company}-${item.medicine}`}
                  type="button"
                  onClick={() => {
                    setSupplier(item.company);
                    setMedicine(item.medicine);
                  }}
                  className="text-left p-2.5 rounded-xl border border-[#E7EFEB] hover:border-[#087F68] bg-[#F5FAF8] transition text-xs cursor-pointer"
                >
                  <p className="font-bold text-[#172D2A]">{item.company} · {item.medicine}</p>
                  <p className="text-gray-500 mt-0.5">{t("Stock:", "মজুত:")} {item.stock} · <b>৳{item.price}/{t("unit", "ইউনিট")}</b></p>
                </button>
              ))}
            </div>
          </div>
          <form onSubmit={createRequest} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Medicine", "ওষুধ")}
              <input required maxLength={100} value={medicine} onChange={(event) => setMedicine(event.target.value)} placeholder={t("Medicine name", "ওষুধের নাম")} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Supplier or pharmacy", "সরবরাহকারী বা ফার্মেসি")}
              <input required maxLength={100} value={supplier} onChange={(event) => setSupplier(event.target.value)} placeholder={t("Supplier name", "সরবরাহকারীর নাম")} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <label className="space-y-1 text-sm font-medium text-gray-600">{t("Quantity (units)", "পরিমাণ (ইউনিট)")}
              <input required type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#087F68]" />
            </label>
            <div className="md:col-span-3 flex gap-3">
              <button type="submit" className="bg-[#087F68] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#066b58]">{t("Submit Request", "অনুরোধ জমা দিন")}</button>
              <button type="button" onClick={resetForm} className="bg-gray-100 px-5 py-3 rounded-xl font-semibold hover:bg-gray-200">{t("Cancel", "বাতিল")}</button>
            </div>
          </form>
        </section>
      )}

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#172D2A]">{t("Request History", "অনুরোধের ইতিহাস")}</h2>
            <p className="text-sm text-gray-400 mt-1">{t("Incoming and outgoing demo requests.", "ইনকামিং এবং আউটগোয়িং ডেমো অনুরোধসমূহ।")}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <label className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-3 sm:w-64">
              <Search size={18} className="text-gray-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Search requests...", "অনুরোধ খুঁজুন...")} className="bg-transparent outline-none text-sm w-full" />
            </label>
            <label className="sr-only" htmlFor="direction-filter">{t("Filter request direction", "অনুরোধের ধরন ফিল্টার")}</label>
            <select id="direction-filter" value={directionFilter} onChange={(event) => setDirectionFilter(event.target.value as "All" | RequestDirection)} className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white">
              <option value="All">{t("All", "সব")}</option>
              <option value="Incoming">{t("Incoming", "ইনকামিং")}</option>
              <option value="Outgoing">{t("Outgoing", "আউটগোয়িং")}</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredRequests.map((request) => (
            <article key={request.id} className="border border-[#E7EFEB] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl"><Package size={22} /></div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-[#172D2A]">{request.medicine}</h3>
                    <span className={`text-[11px] px-2 py-1 rounded-md font-medium ${request.direction === "Incoming" ? "bg-purple-50 text-purple-700" : "bg-[#E5F5EF] text-[#087F68]"}`}>{request.direction === "Incoming" ? t("Incoming", "ইনকামিং") : t("Outgoing", "আউটগোয়িং")}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{request.direction === "Outgoing" ? t("Supplier", "সরবরাহকারী") : t("From", "প্রেরক")}: {request.supplier}</p>
                  <p className="text-xs text-gray-400 mt-1">{request.quantity} {t("units", "টি")} · {request.date}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`text-xs px-3 py-2 rounded-lg font-medium ${statusStyle(request.status)}`}>{t(request.status)}</span>
                <label className="sr-only" htmlFor={`status-${request.id}`}>Update status for {request.medicine}</label>
                <select id={`status-${request.id}`} value={request.status} onChange={(event) => updateStatus(request.id, event.target.value as RequestStatus)} className="border border-gray-200 rounded-lg p-2 text-xs bg-white">
                  {statuses.map((status) => <option key={status} value={status}>{t(status)}</option>)}
                </select>
              </div>
            </article>
          ))}
          {filteredRequests.length === 0 && <p className="text-center text-gray-400 py-8">{t("No requests match your search and filter.", "আপনার অনুসন্ধান ও ফিল্টারের সাথে কোনো অনুরোধ মেলেনি।")}</p>}
        </div>
      </section>
      <p className="text-xs text-gray-400">{t("Demo requests only. No real suppliers are contacted and no orders are placed. Changes reset when the page reloads.", "শুধুমাত্র ডেমো অনুরোধ। কোনো বাস্তব অর্ডার পাঠানো হয় না। পেজ রিলোড করলে পরিবর্তন রিসেট হবে।")}</p>
    </div>
  );
}
