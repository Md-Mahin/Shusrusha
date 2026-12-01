import { useState } from "react";
import DoctorPrescriptionsAnimation from "../components/DoctorPrescriptionsAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  FileText,
  Plus,
  Trash2,
  CheckCircle2,
  Printer,
  ShieldCheck
} from "lucide-react";

interface PrescribedMed {
  id: string;
  name: string;
  generic: string;
  dosage: string;
  frequency: string;
  duration: string;
  instruction: string;
}

export default function DoctorPrescriptions() {
  const { t, isBn } = useLanguage();
  const patientName = "Mahin Rahman (24y, Male)";
  const diagnosis = "Atypical Non-Cardiac Chest Discomfort, Mild Stress Tachycardia";
  const [meds, setMeds] = useState<PrescribedMed[]>([
    {
      id: "med-1",
      name: "Seclo 20mg",
      generic: "Omeprazole USP",
      dosage: "20mg",
      frequency: "1 + 0 + 1",
      duration: "14 days",
      instruction: "30 mins before meals"
    },
    {
      id: "med-2",
      name: "Napa Extend",
      generic: "Paracetamol BP 665mg",
      dosage: "665mg",
      frequency: "1 + 0 + 0",
      duration: "3 days (SOS)",
      instruction: "After food if chest ache recurs"
    }
  ]);

  // Form to add med
  const [newMedName, setNewMedName] = useState("");
  const [newDosage, setNewDosage] = useState("");
  const [newFreq, setNewFreq] = useState("1 + 0 + 1");
  const [newDuration, setNewDuration] = useState("7 days");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName) return;

    setMeds([
      ...meds,
      {
        id: `m-${Date.now()}`,
        name: newMedName,
        generic: "Verified Formulation",
        dosage: newDosage || "Standard",
        frequency: newFreq,
        duration: newDuration,
        instruction: "As advised"
      }
    ]);
    setNewMedName("");
    setNewDosage("");
  };

  const handleRemove = (id: string) => {
    setMeds(meds.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* 0. Top Animated E-Prescriptions & Dispatch Banner */}
      <DoctorPrescriptionsAnimation />

      {/* Header */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFF5EE] text-[#087F68] text-xs font-bold">
            <FileText size={14} />
            <span>{t("Smart Digital Prescription (Rx)")}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
            {t("E-Prescription & Pharmacy Dispatch Generator")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            {t("Issue certified, trackable e-prescriptions with automatic drug-drug interaction screening.", "স্বয়ংক্রিয় ওষুধের প্রতিক্রিয়া যাচাইসহ সনদপ্রাপ্ত ই-প্রেসক্রিপশন তৈরি ও প্রেরণ করুন।")}
          </p>
        </div>

        <button
          onClick={() => {
            setSavedSuccess(true);
            setTimeout(() => setSavedSuccess(false), 3000);
          }}
          className="px-5 py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs sm:text-sm transition flex items-center gap-2 shadow-xs cursor-pointer self-start sm:self-auto"
        >
          <Printer size={16} />
          <span>{t("Issue & Transmit Rx")}</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] text-xs sm:text-sm font-bold flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{t("E-Prescription successfully signed and synced to Patient Record and Lazz Pharma network!", "ই-প্রেসক্রিপশন সফলভাবে স্বাক্ষরিত হয়ে রোগীর রেকর্ড এবং Lazz Pharma নেটওয়ার্কে যুক্ত হয়েছে!")}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Prescription Preview Pad (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          {/* Clinic Header */}
          <div className="border-b-2 border-gray-100 pb-5 flex justify-between items-start">
            <div>
              <h3 className="font-black text-lg text-[#172D2A]">Dr. Ayesha Rahman</h3>
              <p className="text-xs font-semibold text-[#087F68]">MBBS, FCPS (Cardiology) • BMDC Reg: A-48219</p>
              <p className="text-[11px] text-gray-400">National Heart Foundation & Hospital, Dhaka</p>
            </div>
            <div className="text-right text-xs text-gray-400">
              <span className="font-bold text-gray-700 block">{t("Date:", "তারিখ:")} Nov 29, 2026</span>
              <span>Rx ID: #SHU-88219</span>
            </div>
          </div>

          {/* Patient Details */}
          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-gray-400 block font-semibold">{t("Patient:", "রোগী:")}</span>
              <span className="font-black text-gray-800">{patientName}</span>
            </div>
            <div>
              <span className="text-gray-400 block font-semibold">{t("Clinical Impression:", "রোগ নির্ণয়:")}</span>
              <span className="font-bold text-gray-700">{diagnosis}</span>
            </div>
          </div>

          {/* Rx Sign */}
          <div className="space-y-4">
            <span className="text-3xl font-serif font-black text-[#087F68] italic">℞</span>

            {/* Prescribed Medications */}
            <div className="space-y-3">
              {meds.map((med, idx) => (
                <div
                  key={med.id}
                  className="p-3.5 rounded-2xl bg-[#F9FCFB] border border-[#E3EEE9] flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#E5F5EF] text-[#087F68] font-bold text-[10px] flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <h5 className="font-extrabold text-sm text-[#172D2A]">{med.name}</h5>
                      <span className="text-[10px] text-gray-400">({med.generic})</span>
                    </div>
                    <p className="text-gray-600 pl-7">
                      <b>{t("Dose:", "ডোজ:")}</b> {med.frequency} • {med.duration} • <i>{med.instruction}</i>
                    </p>
                  </div>

                  <button
                    onClick={() => handleRemove(med.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition cursor-pointer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Interaction Check */}
          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 text-emerald-900 text-xs flex items-center gap-2.5">
            <ShieldCheck size={16} className="text-[#087F68] shrink-0" />
            <span>
              {isBn
                ? <><b>Gemini ইন্টারঅ্যাকশন স্ক্রিনিং:</b> Seclo 20mg এবং Napa Extend-এর মধ্যে কোনো পার্শ্বপ্রতিক্রিয়া পাওয়া যায়নি। হৃদরোগীর জন্য নিরাপদ।</>
                : <><b>Gemini Interaction Screening:</b> Zero contraindications detected between Seclo 20mg and Napa Extend. Safe for cardiac patient.</>}
            </span>
          </div>
        </div>

        {/* Add Medication Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E7EFEB] rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Plus size={18} className="text-[#087F68]" />
            <h4 className="font-extrabold text-base text-[#172D2A]">{t("Add Medicine to Rx", "প্রেসক্রিপশনে ওষুধ যোগ করুন")}</h4>
          </div>

          <form onSubmit={handleAddMed} className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-gray-700 block">{t("Medicine Brand Name:", "ওষুধের ব্র্যান্ড নাম:")}</label>
              <input
                type="text"
                value={newMedName}
                onChange={(e) => setNewMedName(e.target.value)}
                placeholder={t("e.g. Ace Plus / Azithromycin 500mg", "যেমন: Ace Plus / Azithromycin 500mg")}
                className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-bold text-gray-700 block">{t("Strength:", "মাত্রা:")}</label>
                <input
                  type="text"
                  value={newDosage}
                  onChange={(e) => setNewDosage(e.target.value)}
                  placeholder={t("e.g. 500mg", "যেমন: 500mg")}
                  className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700 block">{t("Frequency:", "খাওয়ার নিয়ম:")}</label>
                <select
                  value={newFreq}
                  onChange={(e) => setNewFreq(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-semibold"
                >
                  <option value="1 + 0 + 1">{isBn ? "১ + ০ + ১ (দৈনিক ২ বার)" : "1 + 0 + 1 (Twice daily)"}</option>
                  <option value="1 + 1 + 1">{isBn ? "১ + ১ + ১ (দৈনিক ৩ বার)" : "1 + 1 + 1 (Thrice daily)"}</option>
                  <option value="1 + 0 + 0">{isBn ? "১ + ০ + ০ (সকালে)" : "1 + 0 + 0 (Morning)"}</option>
                  <option value="0 + 0 + 1">{isBn ? "০ + ০ + ১ (রাতে)" : "0 + 0 + 1 (Bedtime)"}</option>
                  <option value="1 SOS">{isBn ? "১ SOS (প্রয়োজনে)" : "1 SOS (As needed)"}</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700 block">{t("Duration:", "মেয়াদ:")}</label>
              <select
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-semibold"
              >
                <option value="5 days">{isBn ? "৫ দিন" : "5 days"}</option>
                <option value="7 days">{isBn ? "৭ দিন" : "7 days"}</option>
                <option value="14 days">{isBn ? "১৪ দিন" : "14 days"}</option>
                <option value="1 month">{isBn ? "১ মাস" : "1 month"}</option>
                <option value="Continue">{isBn ? "চলমান রাখুন" : "Continue indefinitely"}</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
            >
              <Plus size={14} />
              <span>{t("Add to Prescription", "প্রেসক্রিপশনে যোগ করুন")}</span>
            </button>
          </form>

          {/* Quick Frequent Meds */}
          <div className="pt-3 border-t border-gray-100 space-y-2 text-xs">
            <span className="font-bold text-gray-400 text-[11px] uppercase block">{t("Frequent Cardiology Meds:", "নিয়মিত কার্ডিওলজি ওষুধ:")}</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { name: "Telmisartan 40mg", dose: "40mg" },
                { name: "Rosuvastatin 10mg", dose: "10mg" },
                { name: "Clopidogrel 75mg", dose: "75mg" },
                { name: "Bisoprolol 2.5mg", dose: "2.5mg" }
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => {
                    setNewMedName(m.name);
                    setNewDosage(m.dose);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-[#DFF5EE] hover:text-[#087F68] text-gray-600 font-semibold text-[11px] transition cursor-pointer"
                >
                  + {m.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
