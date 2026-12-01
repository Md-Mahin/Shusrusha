
import { useState } from "react";
import { Link } from "react-router-dom";
import MedicalRecordsAnimation from "../components/MedicalRecordsAnimation";
import {
  FileText,
  Search,
  Upload,
  Download,
  CalendarDays,
  FileImage,
  FilePlus2,
  Bell
} from "lucide-react";
import { addUploadedPrescription } from "../utils/mockReminders";
import { useLanguage } from "../context/LanguageContext";

const initialRecords = [
  {
    id: 1,
    name: "Complete Blood Count",
    category: "Blood Test",
    date: "November 20, 2026",
    doctor: "Dr. Sarah Ahmed",
    type: "PDF"
  },
  {
    id: 2,
    name: "Chest X-Ray",
    category: "Radiology",
    date: "November 12, 2026",
    doctor: "Dr. Rahman",
    type: "JPG"
  },
  {
    id: 3,
    name: "Blood Sugar Report",
    category: "Diabetes",
    date: "October 28, 2026",
    doctor: "Dr. Sarah Ahmed",
    type: "PDF"
  },
  {
    id: 4,
    name: "Lipid Profile",
    category: "Blood Test",
    date: "October 15, 2026",
    doctor: "Dr. Karim",
    type: "PDF"
  }
];

export default function MedicalRecords() {
  const { t, isBn } = useLanguage();
  const [search, setSearch] = useState("");
  const [records, setRecords] = useState(initialRecords);
  const [message, setMessage] = useState("");

  const filteredRecords = records.filter((record) =>
    `${record.name} ${record.category} ${record.doctor}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const isRx = file.name.toLowerCase().includes("rx") || file.name.toLowerCase().includes("presc");
    const newRecord = {
      id: Date.now(),
      name: file.name,
      category: isRx ? "Prescription" : "New Upload",
      date: new Date().toLocaleDateString(),
      doctor: "Dr. Sarah Ahmed",
      type: file.name.split(".").pop()?.toUpperCase() || "FILE"
    };

    setRecords((previous) => [newRecord, ...previous]);
    addUploadedPrescription(file, "Dr. Sarah Ahmed, MBBS");
    setMessage(
      isBn
        ? `${file.name} আপলোড হয়েছে এবং আপনার মেডিকেল রেকর্ড ও ওষুধের রিমাইন্ডারে যুক্ত হয়েছে।`
        : `${file.name} uploaded and added to your Medical Records & Medication Reminders.`
    );
    event.target.value = "";
  }

  return (
    <div className="space-y-4">
      {/* 0. Top Animated Medical Records Locker Banner */}
      <MedicalRecordsAnimation />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">{t("Personal Health")}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172D2A] mt-0.5">
            {t("Medical Records")}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {t("Organize and view your medical history.")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/patient/reminders"
            className="flex items-center justify-center gap-2 bg-white border border-[#E7EFEB] text-[#087F68] px-4 py-3 rounded-xl text-sm font-semibold hover:bg-[#F5FAF8] transition"
          >
            <Bell size={18} />
            {t("View Reminders", "রিমাইন্ডার দেখুন")}
          </Link>

          <label className="flex items-center justify-center gap-2 bg-[#087F68] text-white px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer hover:bg-[#066b58]">
            <Upload size={18} />
            {t("Upload Report", "রিপোর্ট আপলোড করুন")}
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl text-sm">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4">
          <FileText className="text-[#087F68]" size={21} />
          <h2 className="text-2xl sm:text-3xl font-bold mt-2.5">{records.length}</h2>
          <p className="text-sm text-gray-500 mt-0.5">{t("Total reports", "মোট রিপোর্ট")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4">
          <CalendarDays className="text-blue-600" size={21} />
          <h2 className="text-2xl sm:text-3xl font-bold mt-2.5">2026</h2>
          <p className="text-sm text-gray-500 mt-0.5">{t("Record year", "রেকর্ডের বছর")}</p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4">
          <FilePlus2 className="text-orange-500" size={21} />
          <h2 className="text-2xl sm:text-3xl font-bold mt-2.5">EHR</h2>
          <p className="text-sm text-gray-500 mt-0.5">{t("Digital health records", "ডিজিটাল স্বাস্থ্য রেকর্ড")}</p>
        </div>
      </div>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl font-bold text-[#172D2A]">
              {t("Your Reports", "আপনার রিপোর্টসমূহ")}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {t("Example records for prototype demonstration.", "প্রোটোটাইপ প্রদর্শনের জন্য নমুনা রেকর্ড।")}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-3 md:w-72">
            <Search size={18} className="text-gray-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("Search reports...", "রিপোর্ট খুঁজুন...")}
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredRecords.length === 0 && (
            <p className="text-center text-gray-400 py-8">
              {t("No matching reports found.", "কোনো মিল থাকা রিপোর্ট পাওয়া যায়নি।")}
            </p>
          )}

          {filteredRecords.map((record) => (
            <div
              key={record.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#EEF2F0] rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#E5F5EF] text-[#087F68] p-3 rounded-xl">
                  {record.type === "JPG" || record.type === "PNG"
                    ? <FileImage size={22} />
                    : <FileText size={22} />
                  }
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-gray-800">
                    {record.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {t(record.category)} · {record.date}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {record.doctor}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs bg-gray-100 text-gray-600 px-3 py-2 rounded-lg">
                  {record.type}
                </span>

                <button
                  title={t("Demo download unavailable", "ডেমো ডাউনলোড উপলব্ধ নয়")}
                  className="p-2.5 rounded-lg border border-[#E7EFEB] text-gray-500"
                >
                  <Download size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-gray-400">
        {t(
          "Prototype only: uploaded file contents are not stored or sent to a server. The report list resets when the page is refreshed.",
          "শুধুমাত্র প্রোটোটাইপ: আপলোড করা ফাইলের তথ্য সার্ভারে সংরক্ষিত বা পাঠানো হয় না। পেজ রিফ্রেশ করলে তালিকা রিসেট হয়ে যাবে।"
        )}
      </p>

    </div>
  );
}
