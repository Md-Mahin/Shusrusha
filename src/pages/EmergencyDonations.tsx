import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Coins,
  HeartHandshake,
  ShieldCheck,
  Building2,
  PlusCircle,
  X,
  CheckCircle2,
  Eye,
  PhoneCall,
  Stethoscope,
  FileText
} from "lucide-react";
import DonationCoinAnimation from "../components/DonationCoinAnimation";
import { useLanguage } from "../context/LanguageContext";

interface DonationCampaign {
  id: string;
  patientName: string;
  age: number;
  condition: string;
  hospital: string;
  doctorInCharge: string;
  targetAmount: number;
  raisedAmount: number;
  donorsCount: number;
  urgency: "Emergency (48 Hours)" | "High Priority" | "Moderate";
  category: "Pediatric Surgery" | "Cancer & Chemo" | "Trauma ICU" | "Organ / Dialysis";
  verifiedDocNumber: string;
  story: string;
  medicalNotes: string;
  contactPhone: string;
  billingAccount: string;
}

const INITIAL_CAMPAIGNS: DonationCampaign[] = [
  {
    id: "camp-1",
    patientName: "Baby Aayan",
    age: 3,
    condition: "Ventricular Septal Defect (Congenital Heart Defect)",
    hospital: "National Institute of Cardiovascular Diseases (NICVD), Dhaka",
    doctorInCharge: "Prof. Dr. M. A. Hasan, Chief Cardiac Surgeon",
    targetAmount: 180000,
    raisedAmount: 124500,
    donorsCount: 88,
    urgency: "Emergency (48 Hours)",
    category: "Pediatric Surgery",
    verifiedDocNumber: "NICVD-SURG-2026-904",
    story:
      "Aayan requires urgent surgical patch closure of a large VSD before irreversible pulmonary hypertension develops. Family is a rickshaw-puller household with verified hospital invoice.",
    medicalNotes:
      "Large perimembranous VSD (11mm) with severe left-to-right shunt confirmed on Doppler echocardiography. Pre-operative anesthesia clearance complete; scheduled for pediatric cardiac OR upon escrow settlement.",
    contactPhone: "+880 1711-009904",
    billingAccount: "NICVD Pediatric Cardiac Escrow · A/C #4401-904 (bKash Merchant / Bank Direct)",
  },
  {
    id: "camp-2",
    patientName: "Khadija Begum",
    age: 48,
    condition: "Acute Myeloid Leukemia (Chemotherapy Phase 2)",
    hospital: "Dhaka Medical College Hospital (Hematology Ward)",
    doctorInCharge: "Dr. Farhana Yasmin, Associate Consultant",
    targetAmount: 90000,
    raisedAmount: 52000,
    donorsCount: 42,
    urgency: "High Priority",
    category: "Cancer & Chemo",
    verifiedDocNumber: "DMCH-ONCO-8821",
    story:
      "Requires second cycle of cytarabine chemotherapy and supportive platelet transfusions. Direct hospital escrow account settlement.",
    medicalNotes:
      "Diagnosed Acute Myeloid Leukemia (M2 subtype) in consolidation phase 2. Neutropenic monitoring and apheresis platelet support active in DMCH Hematology Unit.",
    contactPhone: "+880 1811-008821",
    billingAccount: "DMCH Hematology Patient Settlement Desk · Ref #8821",
  },
  {
    id: "camp-3",
    patientName: "Sumon Hawlader",
    age: 29,
    condition: "Multiple Traumatic Fractures & Subdural Hematoma",
    hospital: "Square Hospital Trauma Center / DMCH Emergency",
    doctorInCharge: "Dr. Tanvir Ahmed, Neurotrauma Specialist",
    targetAmount: 250000,
    raisedAmount: 215000,
    donorsCount: 164,
    urgency: "Emergency (48 Hours)",
    category: "Trauma ICU",
    verifiedDocNumber: "SQH-TRAUMA-4412",
    story:
      "Victim of a severe highway road accident. Successfully underwent emergency craniotomy; remaining balance is for 6 days of intensive ICU monitoring.",
    medicalNotes:
      "Post-craniotomy evacuation of acute subdural hematoma with stabilized right femur fixation. Currently extubated in Neuro-ICU under intracranial pressure monitoring.",
    contactPhone: "+880 1911-004412",
    billingAccount: "Neuro-Trauma ICU Billing Desk · Case #SQH-4412",
  },
  {
    id: "camp-4",
    patientName: "Nusrat Jahan",
    age: 14,
    condition: "Beta Thalassemia Major (Iron Chelation Therapy)",
    hospital: "Sir Salimullah Medical College (Mitford Hospital)",
    doctorInCharge: "Dr. Kazi Rafiqul, Pediatric Hematologist",
    targetAmount: 60000,
    raisedAmount: 43500,
    donorsCount: 31,
    urgency: "Moderate",
    category: "Organ / Dialysis",
    verifiedDocNumber: "SSMC-PEDI-1104",
    story:
      "Bi-weekly blood transfusions and 6-month supply of oral iron chelator (Deferasirox) to prevent cardiac hemosiderosis.",
    medicalNotes:
      "Transfusion-dependent Beta Thalassemia Major with elevated serum ferritin (>2,400 ng/mL). Requires uninterrupted leukodepleted packed RBCs and daily chelation therapy.",
    contactPhone: "+880 1611-001104",
    billingAccount: "Mitford Pediatric Thalassemia Unit · Escrow #1104",
  }
];

export default function EmergencyDonations() {
  const { t, isBn } = useLanguage();
  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(INITIAL_CAMPAIGNS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<DonationCampaign | null>(null);
  const [donatedToast, setDonatedToast] = useState<string | null>(null);
  const detailsDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    if (selectedCampaign) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedCampaign]);

  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = "";
      setSelectedCampaign(null);
    };
    dialog.addEventListener("close", handleNativeClose);

    // Fallback light-dismiss only when native closedby attribute is unsupported
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("close", handleNativeClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, []);

  // Mock Form State
  const [mockName, setMockName] = useState("Sabbir Hossain");
  const [mockAge, setMockAge] = useState("28");
  const [mockCondition, setMockCondition] = useState("Kidney Failure - Emergency Dialysis & AV Fistula Surgery");
  const [mockHospital, setMockHospital] = useState("National Institute of Kidney Diseases & Urology (NIKDU)");
  const [mockTarget, setMockTarget] = useState("120000");
  const [mockDoctor, setMockDoctor] = useState("Prof. Dr. M. R. Talukder (Reg #A-39912)");
  const [mockStory, setMockStory] = useState(
    "Patient requires emergency AV Fistula surgery and 8 dialysis cycles. Hospital admission certificate and diagnostic bills verified."
  );

  const handleCreateMockAppeal = (e: React.FormEvent) => {
    e.preventDefault();
    const created: DonationCampaign = {
      id: `camp-${Date.now()}`,
      patientName: mockName.trim() || "Anonymous Patient",
      age: Number(mockAge) || 30,
      condition: mockCondition.trim() || "Emergency Surgery",
      hospital: mockHospital.trim() || "Dhaka Medical College Hospital",
      doctorInCharge: mockDoctor.trim() || "Consultant Surgeon",
      targetAmount: Number(mockTarget) || 100000,
      raisedAmount: 5000,
      donorsCount: 1,
      urgency: "Emergency (48 Hours)",
      category: "Organ / Dialysis",
      verifiedDocNumber: `VERIFIED-${Math.floor(1000 + Math.random() * 9000)}`,
      story: mockStory.trim(),
      medicalNotes: mockStory.trim(),
      contactPhone: "+880 1700-009999",
      billingAccount: `${mockHospital.trim() || "Hospital"} Billing Escrow · Direct Settlement`,
    };

    setCampaigns([created, ...campaigns]);
    setIsModalOpen(false);
    setDonatedToast(
      isBn
        ? `${created.patientName}-এর জন্য আপনার জরুরি তহবিল আবেদন হাসপাতাল নিষ্পত্তির জন্য জমা দেওয়া হয়েছে!`
        : `Your emergency funding appeal for ${created.patientName} has been submitted for hospital settlement!`
    );
    setTimeout(() => setDonatedToast(null), 4000);
  };

  const handleSimulateDonation = (campaignId: string, amount: number) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id === campaignId) {
          const newRaised = Math.min(c.targetAmount, c.raisedAmount + amount);
          return {
            ...c,
            raisedAmount: newRaised,
            donorsCount: c.donorsCount + 1
          };
        }
        return c;
      })
    );
    setDonatedToast(
      isBn
        ? `bKash/Nagad ডেমো গেটওয়ের মাধ্যমে ৳ ${amount.toLocaleString()} অনুদান সফলভাবে যুক্ত হয়েছে!`
        : `৳ ${amount.toLocaleString()} simulated contribution successfully credited via bKash/Nagad mock gateway!`
    );
    setTimeout(() => setDonatedToast(null), 3500);
  };

  return (
    <div className="space-y-4">
      {/* 1. TOP ANIMATED COIN-INTO-BANK BANNER */}
      <DonationCoinAnimation />

      {/* 2. HEADER & CREATE APPEAL BUTTON */}
      <div className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3.5">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
            {t("Verified Emergency Medical Crowdfunding", "যাচাইকৃত জরুরি চিকিৎসা তহবিল")}
          </h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-xs self-start md:self-auto"
        >
          <PlusCircle size={17} />
          <span>{t("Request Emergency Funding", "জরুরি তহবিলের আবেদন")}</span>
        </button>
      </div>

      {/* Success Notification */}
      <AnimatePresence>
        {donatedToast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-2xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-xs"
          >
            <CheckCircle2 size={18} />
            <span>{donatedToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. ACTIVE CAMPAIGNS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {campaigns.map((camp) => {
          const percent = Math.min(100, Math.round((camp.raisedAmount / camp.targetAmount) * 100));
          return (
            <div
              key={camp.id}
              className="bg-white border border-[#E7EFEB] rounded-3xl p-4 sm:p-5 shadow-xs space-y-3 hover:border-[#087F68]/40 transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Tag row */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      camp.urgency.includes("48 Hours")
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {camp.urgency.includes("48 Hours")
                      ? t("Emergency (48 Hours)", "জরুরি (৪৮ ঘণ্টা)")
                      : camp.urgency === "Moderate"
                      ? t("Moderate", "মাঝারি")
                      : camp.urgency}
                  </span>

                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                    {t(camp.category)}
                  </span>
                </div>

                {/* Patient & Condition */}
                <div>
                  <h4 className="font-extrabold text-base sm:text-lg text-[#172D2A] leading-snug">
                    {camp.patientName} ({camp.age}{t("y", " বছর")})
                  </h4>
                  <p className="text-xs font-bold text-[#087F68] mt-0.5">{t(camp.condition)}</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#172D2A]">
                      ৳ {camp.raisedAmount.toLocaleString()} <span className="text-gray-400 font-normal">{t("raised", "সংগৃহীত")}</span>
                    </span>
                    <span className="text-gray-500 font-semibold">{t("Goal:", "লক্ষ্য:")} ৳ {camp.targetAmount.toLocaleString()}</span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#087F68] to-emerald-400 transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-400 pt-0.5">
                    <span>{percent}% {t("funded", "সংগ্রহ সম্পন্ন")}</span>
                    <span>{camp.donorsCount} {t("verified donors", "জন যাচাইকৃত দাতা")}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSimulateDonation(camp.id, 500)}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#087F68] border border-emerald-200 font-bold text-xs transition cursor-pointer"
                  >
                    + ৳ 500
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateDonation(camp.id, 1000)}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#087F68] border border-emerald-200 font-bold text-xs transition cursor-pointer"
                  >
                    + ৳ 1,000
                  </button>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedCampaign(camp)}
                    className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition cursor-pointer inline-flex items-center gap-1"
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>{t("See Details", "বিস্তারিত দেখুন")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSimulateDonation(camp.id, 2000)}
                    className="px-4 py-1.5 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <HeartHandshake size={14} aria-hidden="true" />
                    <span>{t("Donate Online", "অনলাইনে দান করুন")}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. MODAL: CREATE DONATION REQUEST */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-100 space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Coins size={20} className="text-[#087F68]" />
                  <h3 className="font-extrabold text-lg text-[#172D2A]">{t("Request Medical Donation", "চিকিৎসা সহায়তার আবেদন")}</h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateMockAppeal} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Patient Name:", "রোগীর নাম:")}</label>
                    <input
                      type="text"
                      value={mockName}
                      onChange={(e) => setMockName(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Age:", "বয়স:")}</label>
                    <input
                      type="number"
                      value={mockAge}
                      onChange={(e) => setMockAge(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">{t("Diagnosis / Surgical Procedure:", "রোগ নির্ণয় / অস্ত্রোপচার:")}</label>
                  <input
                    type="text"
                    value={mockCondition}
                    onChange={(e) => setMockCondition(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">{t("Treating Hospital & Department:", "চিকিৎসাধীন হাসপাতাল ও বিভাগ:")}</label>
                  <input
                    type="text"
                    value={mockHospital}
                    onChange={(e) => setMockHospital(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Target Needed (৳ BDT):", "প্রয়োজনীয় তহবিল (৳ BDT):")}</label>
                    <input
                      type="number"
                      value={mockTarget}
                      onChange={(e) => setMockTarget(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs font-bold text-[#087F68]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">{t("Treating Doctor BMDC ID:", "চিকিৎসকের BMDC আইডি:")}</label>
                    <input
                      type="text"
                      value={mockDoctor}
                      onChange={(e) => setMockDoctor(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">{t("Clinical Summary & Medical Background:", "চিকিৎসার সারসংক্ষেপ ও বিবরণ:")}</label>
                  <textarea
                    rows={3}
                    value={mockStory}
                    onChange={(e) => setMockStory(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#087F68] text-xs leading-relaxed"
                  />
                </div>

                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#087F68] shrink-0" />
                  <span>
                    {isBn ? (
                      <><b>সরাসরি বিল নিষ্পত্তির নিশ্চয়তা:</b> অনুদানের অর্থ সরাসরি {mockHospital}-এর বিলিং কাউন্টারে পাঠানো হয়।</>
                    ) : (
                      <><b>Direct Settlement Guarantee:</b> Donated amounts are remitted directly to the billing counter of {mockHospital}.</>
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 cursor-pointer"
                  >
                    {t("Cancel", "বাতিল")}
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold transition cursor-pointer shadow-xs"
                  >
                    {t("Publish Verified Appeal", "যাচাইকৃত আবেদন প্রকাশ করুন")}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* NATIVE MODAL DIALOG: CAMPAIGN FULL DETAILS */}
      <dialog
        ref={detailsDialogRef}
        aria-labelledby="campaign-details-title"
        {...({ closedby: "any" } as Record<string, unknown>)}
        className="m-auto w-[min(94vw,600px)] max-h-[88vh] rounded-3xl bg-white p-0 shadow-2xl border border-[#E7EFEB] overflow-hidden text-left"
      >
        {selectedCampaign && (
          <div className="flex flex-col max-h-[88vh]">
            <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-3 bg-[#F5FAF8]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      selectedCampaign.urgency.includes("48 Hours")
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {selectedCampaign.urgency}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white text-gray-600 border border-gray-200">
                    {t(selectedCampaign.category)}
                  </span>
                </div>
                <h1 id="campaign-details-title" className="text-lg sm:text-xl font-black text-[#172D2A]">
                  {selectedCampaign.patientName} ({selectedCampaign.age}{t("y", " বছর")})
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => detailsDialogRef.current?.close()}
                aria-label={t("Close details", "বিস্তারিত বন্ধ করুন")}
                className="p-1.5 rounded-xl bg-white hover:bg-gray-100 text-gray-500 hover:text-gray-800 border border-gray-200 cursor-pointer shrink-0"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Medical Conditions */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-1.5">
                <h2 className="font-extrabold text-sm text-[#172D2A] flex items-center gap-1.5">
                  <Stethoscope size={15} className="text-[#087F68]" aria-hidden="true" />
                  <span>{t("Medical Conditions", "চিকিৎসা অবস্থা")}</span>
                </h2>
                <p className="font-bold text-[#087F68]">{t(selectedCampaign.condition)}</p>
                <p className="text-gray-600 leading-relaxed">{t(selectedCampaign.medicalNotes)}</p>
                <p className="text-[11px] text-gray-600 pt-1">
                  {t("Treating Physician:", "দায়িত্বপ্রাপ্ত চিকিৎসক:")} <b className="text-gray-800">{selectedCampaign.doctorInCharge}</b>
                </p>
              </div>

              {/* Full Patient Story */}
              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                <h2 className="font-extrabold text-sm text-[#172D2A] flex items-center gap-1.5">
                  <FileText size={15} className="text-[#087F68]" aria-hidden="true" />
                  <span>{t("Patient Story", "রোগীর বিস্তারিত বিবরণ")}</span>
                </h2>
                <p className="text-gray-700 leading-relaxed">{t(selectedCampaign.story)}</p>
              </div>

              {/* Contacts & Donation Details */}
              <div className="p-3.5 rounded-2xl bg-white border border-gray-200 space-y-2">
                <h2 className="font-extrabold text-sm text-[#172D2A] flex items-center gap-1.5">
                  <Building2 size={15} className="text-[#087F68]" aria-hidden="true" />
                  <span>{t("Contacts & Donation Details", "যোগাযোগ ও অনুদানের তথ্য")}</span>
                </h2>
                <div className="space-y-1.5 text-gray-600">
                  <p>
                    <span className="text-gray-400">{t("Hospital:", "হাসপাতাল:")}</span>{" "}
                    <b className="text-gray-800">{selectedCampaign.hospital}</b>
                  </p>
                  <p>
                    <span className="text-gray-400">{t("Verification Ref:", "যাচাইকরণ নম্বর:")}</span>{" "}
                    <b className="text-[#087F68]">{selectedCampaign.verifiedDocNumber}</b>
                  </p>
                  <p>
                    <span className="text-gray-400">{t("Donation Account:", "অনুদান অ্যাকাউন্ট:")}</span>{" "}
                    <b className="text-gray-800">{selectedCampaign.billingAccount}</b>
                  </p>
                  <p>
                    <span className="text-gray-400">{t("Coordinator Contact:", "যোগাযোগ নম্বর:")}</span>{" "}
                    <a
                      href={`tel:${selectedCampaign.contactPhone.replace(/[^0-9+]/g, "")}`}
                      className="font-bold text-[#087F68] hover:underline inline-flex items-center gap-1"
                    >
                      <PhoneCall size={12} aria-hidden="true" />
                      {selectedCampaign.contactPhone}
                    </a>
                  </p>
                  <p>
                    <span className="text-gray-400">{t("Funding Progress:", "তহবিলের অগ্রগতি:")}</span>{" "}
                    <b className="text-gray-800">
                      ৳ {selectedCampaign.raisedAmount.toLocaleString()} / ৳ {selectedCampaign.targetAmount.toLocaleString()}
                    </b>{" "}
                    ({selectedCampaign.donorsCount} {t("verified donors", "জন যাচাইকৃত দাতা")})
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-end gap-2 bg-white">
              <button
                type="button"
                onClick={() => detailsDialogRef.current?.close()}
                className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-bold text-xs hover:bg-gray-50 cursor-pointer"
              >
                {t("Close", "বন্ধ করুন")}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = selectedCampaign.id;
                  detailsDialogRef.current?.close();
                  handleSimulateDonation(id, 2000);
                }}
                className="px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066855] text-white font-bold text-xs transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <HeartHandshake size={14} aria-hidden="true" />
                <span>{t("Donate Online (+ ৳ 2,000)", "অনলাইনে দান করুন (+ ৳ ২,০০০)")}</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
