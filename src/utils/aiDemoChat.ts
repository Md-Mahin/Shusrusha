import type { PortalRole } from "./userProfile";

export type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export const AI_SUGGESTIONS = [
  {
    en: "Explain my blood test report",
    bn: "আমার রক্ত পরীক্ষার রিপোর্টটি বুঝিয়ে দিন",
  },
  {
    en: "What does blood pressure mean?",
    bn: "রক্তচাপ বা ব্লাড প্রেসার বলতে কী বোঝায়?",
  },
  {
    en: "How can I organize my health records?",
    bn: "আমি কীভাবে আমার স্বাস্থ্য রেকর্ড গুছিয়ে রাখব?",
  },
] as const;

export interface PortalAIConfig {
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  greetingEn: string;
  greetingBn: string;
  placeholderEn: string;
  placeholderBn: string;
  fullViewPath?: string;
  suggestions: ReadonlyArray<{ en: string; bn: string }>;
}

export const PORTAL_AI_CONFIG: Record<PortalRole, PortalAIConfig> = {
  patient: {
    titleEn: "AI Health Assistant",
    titleBn: "AI স্বাস্থ্য অ্যাসিস্ট্যান্ট",
    subtitleEn: "Patient Support · Reports & Care",
    subtitleBn: "রোগী সহায়তা · রিপোর্ট ও পরিচর্যা",
    greetingEn: "Hello! Ask about lab reports, prescriptions, symptoms, or booking doctor checkups.",
    greetingBn: "হ্যালো! ল্যাব রিপোর্ট, প্রেসক্রিপশন, উপসর্গ বা ডাক্তার চেকআপ বুকিং সম্পর্কে জিজ্ঞাসা করুন।",
    placeholderEn: "Ask a health-related question...",
    placeholderBn: "স্বাস্থ্যবিষয়ক যেকোনো প্রশ্ন করুন...",
    fullViewPath: "/patient/ai-assistant",
    suggestions: AI_SUGGESTIONS,
  },
  doctor: {
    titleEn: "AI Clinical Assistant",
    titleBn: "AI ক্লিনিক্যাল অ্যাসিস্ট্যান্ট",
    subtitleEn: "OPD Triage · Rx & Diagnostics",
    subtitleBn: "ওপিডি ট্রায়াজ · প্রেসক্রিপশন ও পরীক্ষা",
    greetingEn: "Ready for OPD rounds. Ask about triage red flags, drug interactions, or diagnostic interpretation.",
    greetingBn: "ওপিডি রাউন্ডের জন্য প্রস্তুত। ট্রায়াজ সতর্কতা, ওষুধের ইন্টারঅ্যাকশন বা ডায়াগনস্টিক বিশ্লেষণ সম্পর্কে জিজ্ঞাসা করুন।",
    placeholderEn: "Ask about triage, Rx interactions, ECG/labs...",
    placeholderBn: "ট্রায়াজ, ওষুধের ইন্টারঅ্যাকশন বা ল্যাব সম্পর্কে লিখুন...",
    suggestions: [
      {
        en: "Check interaction: Telmisartan + NSAIDs",
        bn: "ইন্টারঅ্যাকশন দেখুন: Telmisartan + NSAIDs",
      },
      {
        en: "Chest pain red-flag ECG & Troponin criteria",
        bn: "বুক ব্যথার জরুরি ECG ও ট্রপোনিন নির্দেশিকা",
      },
      {
        en: "Draft follow-up plan for borderline HbA1c",
        bn: "বর্ডারলাইন HbA1c-এর ফলো-আপ পরিকল্পনা তৈরি করুন",
      },
    ],
  },
  pharmacy: {
    titleEn: "AI Dispensary Assistant",
    titleBn: "AI ডিসপেনসারি অ্যাসিস্ট্যান্ট",
    subtitleEn: "Inventory · Cold-Chain & Generics",
    subtitleBn: "ইনভেন্টরি · কোল্ড-চেইন ও জেনেরিক",
    greetingEn: "Ask about generic bioequivalents, low-stock reorder thresholds, insulin cold-chain rules, or orders.",
    greetingBn: "জেনেরিক বিকল্প, লো-স্টক রিঅর্ডার সীমা, ইনসুলিন কোল্ড-চেইন বা অর্ডার সম্পর্কে জিজ্ঞাসা করুন।",
    placeholderEn: "Ask about medicine stock, generics, cold-chain...",
    placeholderBn: "ওষুধের মজুত, জেনেরিক বা কোল্ড-চেইন সম্পর্কে লিখুন...",
    suggestions: [
      {
        en: "Bioequivalent alternatives for Seclo 20mg",
        bn: "Seclo 20mg-এর সমতুল্য জেনেরিক বিকল্প কী?",
      },
      {
        en: "Recommended reorder buffer for Napa 500mg",
        bn: "Napa 500mg-এর আদর্শ রিঅর্ডার বাফার কত?",
      },
      {
        en: "Verify insulin 2°C–8°C cold-chain range",
        bn: "ইনসুলিনের ২°C–৮°C কোল্ড-চেইন নীতি যাচাই করুন",
      },
    ],
  },
  supplier: {
    titleEn: "AI Supply Chain Assistant",
    titleBn: "AI সাপ্লাই চেইন অ্যাসিস্ট্যান্ট",
    subtitleEn: "Demand Forecast · Batch & Depot",
    subtitleBn: "চাহিদা পূর্বাভাস · ব্যাচ ও ডিপো",
    greetingEn: "HealthCast AI active. Ask about dengue IV saline surge allocations, <90d batch clearance, or depot routing.",
    greetingBn: "HealthCast AI সক্রিয়। ডেঙ্গু স্যালাইন চাহিদা, ৯০ দিনের কম মেয়াদী ব্যাচ ক্লিয়ারেন্স বা ডিপো রুট সম্পর্কে জানুন।",
    placeholderEn: "Ask about demand surges, MOQs, batch expiry...",
    placeholderBn: "চাহিদা পূর্বাভাস, MOQ বা ব্যাচ মেয়াদ সম্পর্কে লিখুন...",
    fullViewPath: "/supplier/demand-ai",
    suggestions: [
      {
        en: "Forecast Dhaka dengue IV saline allocation",
        bn: "ঢাকায় ডেঙ্গু IV স্যালাইনের চাহিদা ও বরাদ্দ দেখুন",
      },
      {
        en: "Clearance plan for batches <90 days expiry",
        bn: "৯০ দিনের কম মেয়াদী ব্যাচের ক্লিয়ারেন্স পরিকল্পনা",
      },
      {
        en: "Optimize Mirpur & Uttara wholesale vans",
        bn: "মিরপুর ও উত্তরা হাবের ডেলিভারি ভ্যান রুট সাজান",
      },
    ],
  },
  ambulance: {
    titleEn: "AI Dispatch Assistant",
    titleBn: "AI ডিসপ্যাচ অ্যাসিস্ট্যান্ট",
    subtitleEn: "999 Telemetry · ALS/ICU Protocols",
    subtitleBn: "৯৯৯ টেলিমেট্রি · জীবনরক্ষাকারী প্রোটোকল",
    greetingEn: "Unit 04 AI standby. Ask about O₂ flow duration, pre-arrival CCU handoff steps, or clear corridors.",
    greetingBn: "ইউনিট ০৪ AI প্রস্তুত। O₂ সরবরাহ সময়, CCU হ্যান্ডঅফ ধাপ বা দ্রুত করিডোর সম্পর্কে জিজ্ঞাসা করুন।",
    placeholderEn: "Ask about O₂ endurance, triage handoff, routes...",
    placeholderBn: "O₂ সময়সীমা, হ্যান্ডঅফ বা রুট সম্পর্কে লিখুন...",
    suggestions: [
      {
        en: "Calculate 1000L O₂ duration at 10 L/min",
        bn: "১০ লিটার/মিনিট প্রবাহে 1000L O₂ কতক্ষণ চলবে?",
      },
      {
        en: "Pre-arrival cardiac CCU handoff checklist",
        bn: "কার্ডিয়াক CCU প্রাক-আগমন হ্যান্ডঅফ চেকলিস্ট",
      },
      {
        en: "Fastest green-wave corridor to DMCH now",
        bn: "এখন ঢামেক যাওয়ার দ্রুততম গ্রিন-ওয়ে করিডোর কোনটি?",
      },
    ],
  },
};

export function getDemoAssistantReply(isBn: boolean): string {
  return isBn
    ? "এটি একটি প্রদর্শনী উত্তর। AI অ্যাসিস্ট্যান্ট এখনো লাইভ সার্ভারে সংযুক্ত নয়। পূর্ণাঙ্গ সংস্করণে এখানে আপনার স্বাস্থ্য তথ্য ও মেডিকেল রিপোর্টের সারসংক্ষেপ প্রদান করা হবে।"
    : "This is a demonstration response. The AI assistant is not connected yet. During the development phase, this area will provide carefully designed health information and medical report summaries.";
}

export function getPortalAssistantReply(
  role: PortalRole,
  query: string,
  isBn: boolean
): string {
  const q = query.toLowerCase();

  if (role === "doctor") {
    if (q.includes("interaction") || q.includes("telmisartan") || q.includes("nsaid") || q.includes("ইন্টারঅ্যাকশন")) {
      return isBn
        ? "ক্লিনিক্যাল সতর্কতা: Telmisartan (ARB)-এর সাথে দীর্ঘমেয়াদী NSAID ব্যবহারে অ্যান্টিহাইপারটেনসিভ প্রভাব কমে এবং কিডনির ঝুঁকি বাড়ে। প্রয়োজনে Paracetamol বিকল্প বিবেচনা করুন ও ক্রিয়েটিনিন/K+ পর্যবেক্ষণ করুন।"
        : "Clinical note: Combining Telmisartan (ARB) with NSAIDs can attenuate BP lowering and increase AKI risk (“triple whammy” if on diuretics). Prefer acetaminophen when possible and monitor serum creatinine/potassium.";
    }
    if (q.includes("ecg") || q.includes("troponin") || q.includes("chest") || q.includes("বুক ব্যথা")) {
      return isBn
        ? "ACS প্রোটোকল: ১০ মিনিটের মধ্যে ১২-লিড ECG করুন। ST-উত্থান, নতুন LBBB বা গতিশীল T-ইনভার্শন এবং ০/১-ঘণ্টা হাই-সেন্সিটিভিটি ট্রপোনিন-I > সীমা হলে অবিলম্বে CCU রেফারেল চালু করুন।"
        : "ACS triage: Obtain a 12-lead ECG within 10 mins. Dynamic ST/T changes, ST-elevation, or rising 0h/1h hs-Troponin-I warrant immediate Cardiology CCU activation.";
    }
    return isBn
      ? "OPD ক্লিনিক্যাল সহায়তা: কার্ডিয়াক লক্ষণ, ল্যাব ট্রেন্ড ও প্রেসক্রিপশন ডোজ যাচাইয়ের সারসংক্ষেপ প্রস্তুত রয়েছে। E-Prescriptions থেকে সরাসরি ডিজিটাল সই যুক্ত করতে পারেন।"
      : "OPD Clinical Brief: Differential triage markers, lab trends, and prescription safety checks are aligned with room 402 guidelines. Review vitals or issue a signed digital Rx directly from E-Prescriptions.";
  }

  if (role === "pharmacy") {
    if (q.includes("seclo") || q.includes("generic") || q.includes("বিকল্প") || q.includes("জেনেরিক")) {
      return isBn
        ? "জেনেরিক ম্যাচ: Seclo 20mg (Omeprazole)-এর সমতুল্য অনুমোদিত বিকল্প হলো Losectil 20mg বা Sergel 20mg (Esomeprazole—রোগীর সম্মতি/ডাক্তারের অনুমোদন সাপেক্ষে)। বর্তমান মজুত: ৮ ইউনিট।"
        : "Generic guide: Approved Omeprazole 20mg alternatives for Seclo 20mg include Losectil 20mg capsule; PPI switch (e.g., Sergel 20mg) requires prescriber confirmation. Current Seclo stock: 8 units (Low).";
    }
    if (q.includes("cold") || q.includes("insulin") || q.includes("২°c") || q.includes("কোল্ড")) {
      return isBn
        ? "কোল্ড-চেইন মানদণ্ড: অব্যবহৃত ইনসুলিন ও বায়োলজিক্স ২°C–৮°C তাপমাত্রায় রাখুন (কখনো ফ্রিজে জমাবেন না)। ইনসুলেটেড ডেলিভারি পাউচে জেল প্যাক সহ প্রেরণ করুন।"
        : "Cold-chain standard: Keep unopened insulin and biologics strictly between 2°C–8°C (never freeze). Dispatch customer orders with calibrated phase-change gel packs.";
    }
    return isBn
      ? "ডিসপেনসারি সারসংক্ষেপ: ২টি পণ্যে কম মজুত (Seclo 20mg, Monas 10mg) এবং ১টি স্টক-আউট (Ace 500mg)। Restock Requests থেকে পাইকারি অর্ডার পাঠাতে পারেন।"
      : "Dispensary brief: 2 low-stock SKUs (Seclo 20mg, Monas 10mg) and 1 out-of-stock SKU (Ace 500mg) flagged. Recommend triggering wholesale restock of 150+ units each.";
  }

  if (role === "supplier") {
    if (q.includes("dengue") || q.includes("saline") || q.includes("স্যালাইন") || q.includes("চাহিদা")) {
      return isBn
        ? "HealthCast AI বিশ্লেষণ: মিরপুর, ধানমন্ডি ও মিটফোর্ড হাবে IV Normal Saline চাহিদা +১৪৫% বৃদ্ধি পাচ্ছে। ডিপোতে বর্তমানে ২৪০ কার্টন রয়েছে—অবিলম্বে ১,২০০ কার্টনের PO অনুমোদন করুন।"
        : "HealthCast Forecast: Dhaka dengue corridor shows +145% IV Normal Saline surge. Central depot buffer stands at 240 cartons—pre-allocate 1,200 cartons via Auto-Draft Manufacturer PO.";
    }
    if (q.includes("90") || q.includes("expiry") || q.includes("batch") || q.includes("মেয়াদ")) {
      return isBn
        ? "ব্যাচ ক্লিয়ারেন্স: BEX-2024-SL8 (১৯ দিন বাকি) ও INC-2024-MN1 (৪৮ দিন বাকি) ২৫% ছাড়ে চ্যারিটি ক্লিনিক ও জরুরি ডিসপেনসারিতে অফার করার সুপারিশ করা হয়েছে।"
        : "Expiry mitigation: 2 batches (<90d window: BEX-2024-SL8 at 19d critical, INC-2024-MN1 at 48d) are eligible for automated 25% clearance offers to high-turnover clinics.";
    }
    return isBn
      ? "সাপ্লাই চেইন সহায়তা: বর্তমানে ৩টি পেন্ডিং ফার্মেসি অর্ডার এবং ৬টি ডেলিভারি ভ্যান সক্রিয় রয়েছে। AI Demand Forecast ট্যাবে পূর্ণ আঞ্চলিক চাপ দেখতে পারেন।"
      : "Supply Chain Brief: 3 pending pharmacy requisitions active and 6 cold-chain vans deployed. Pre-stock antipyretics & IV fluids ahead of the 10-day Dhaka North spike.";
  }

  if (role === "ambulance") {
    if (q.includes("o2") || q.includes("o₂") || q.includes("1000") || q.includes("oxygen") || q.includes("প্রবাহ")) {
      return isBn
        ? "অক্সিজেন হিসাব: ১,০০০ লিটার মূল সিলিন্ডার ৮৮% (১,৪৫০ PSI) পূর্ণ অবস্থায় ১০ L/মিনিট প্রবাহে প্রায় ৮৮ মিনিট অবিচ্ছিন্ন সাপোর্ট দেবে; পাশাপাশি পোর্টেবল ৯৫% রিজার্ভ প্রস্তুত রয়েছে।"
        : "O₂ Calculation: Main 1000L tank at 88% (1450 PSI) sustains ~88 minutes continuous delivery at 10 L/min, backed by a 95%-full portable rescue cylinder.";
    }
    if (q.includes("dmch") || q.includes("route") || q.includes("corridor") || q.includes("করিডোর") || q.includes("ঢামেক")) {
      return isBn
        ? "দ্রুততম রুট: করিডোর আলফা (শাহবাগ -> সচিবালয় রোড -> ঢামেক) বর্তমানে গ্রিন-ওয়ে ক্লিয়ার (৩৮ কিমি/ঘণ্টা, আনুমানিক ৪–৫ মিনিট)। প্রাক-আগমন CCU এলার্ট প্রেরণ করুন।"
        : "Fastest Route: Corridor Alpha (Shahbagh -> Secretariat Rd -> DMCH) is currently Clear Wave (38 km/h, ETA ~4–5 mins). Trigger ER Cardiac CCU pre-arrival alert.";
    }
    return isBn
      ? "ডিসপ্যাচ প্রোটোকল: ধানমন্ডি ২৭ থেকে কোড-রেড কার্ডিয়াক কলের জন্য হাই-ফ্লো O₂ মাস্ক ও স্ট্রেচার প্রস্তুত রাখুন; ঢামেক জরুরি CCU উইং-এ মিটার ভাড়া ৳১,৮০০ নির্ধারিত।"
      : "Dispatch Brief: Unit 04 equipment self-tests pass (100% ventilator & AED battery). Confirm High-Flow O₂ mask readiness on pickup and pre-notify DMCH Cardiac CCU.";
  }

  // Patient default contextual replies
  if (q.includes("blood") || q.includes("test") || q.includes("রক্ত") || q.includes("রিপোর্ট")) {
    return isBn
      ? "রক্ত পরীক্ষার সাধারণ টিপস: CBC-তে হিমোগ্লোবিন, WBC ও প্লেটলেট, আর লিপিড/HbA1c সূচক রেফারেন্স রেঞ্জের সাথে মিলিয়ে দেখা হয়। পূর্ণ রিপোর্ট আপলোডের জন্য Full View পেজ ব্যবহার করুন।"
      : "Blood test tip: Check CBC markers (Hemoglobin, WBC, Platelets) alongside fasting glucose/HbA1c against reference ranges. Open Full View to attach a PDF/image lab report for structured breakdown.";
  }
  if (q.includes("pressure") || q.includes("রক্তচাপ") || q.includes("প্রেসার")) {
    return isBn
      ? "রক্তচাপ নির্দেশিকা: স্বাভাবিক রক্তচাপ প্রায় ১২০/৮০ mmHg। ক্রমাগত ≥১৪০/৯০ mmHg হলে চিকিৎসকের পরামর্শ নিন—Checkup পেজ থেকে সরাসরি কার্ডিওলজিস্ট বুক করতে পারেন।"
      : "Blood pressure note: Normal resting BP is around 120/80 mmHg. Persistent readings ≥140/90 mmHg warrant evaluation—you can book a cardiologist directly from the Checkup tab.";
  }
  return getDemoAssistantReply(isBn);
}

export function getLabUploadReply(fileName: string, isBn: boolean): string {
  return isBn
    ? `সারসংক্ষেপ (${fileName}): অধিকাংশ মান স্বাভাবিক সীমার মধ্যে রয়েছে, কিছু সূচক সামান্য বর্ডারলাইন। দ্রুত পরামর্শ: পর্যাপ্ত পানি পান করুন এবং Dr. Ayesha Rahman-এর সাথে ফলো-আপ করুন (ডাক্তারের ওভারভিউর জন্য প্রস্তুত)।`
    : `Summary (${fileName}): Values within reference range except mild borderline markers. Quick suggestion: Stay hydrated & follow up with Dr. Ayesha Rahman (ready for doctor overview).`;
}
