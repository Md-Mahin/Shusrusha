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

export function getDemoAssistantReply(isBn: boolean): string {
  return isBn
    ? "এটি একটি প্রদর্শনী উত্তর। AI অ্যাসিস্ট্যান্ট এখনো লাইভ সার্ভারে সংযুক্ত নয়। পূর্ণাঙ্গ সংস্করণে এখানে আপনার স্বাস্থ্য তথ্য ও মেডিকেল রিপোর্টের সারসংক্ষেপ প্রদান করা হবে।"
    : "This is a demonstration response. The AI assistant is not connected yet. During the development phase, this area will provide carefully designed health information and medical report summaries.";
}

export function getLabUploadReply(fileName: string, isBn: boolean): string {
  return isBn
    ? `সারসংক্ষেপ (${fileName}): অধিকাংশ মান স্বাভাবিক সীমার মধ্যে রয়েছে, কিছু সূচক সামান্য বর্ডারলাইন। দ্রুত পরামর্শ: পর্যাপ্ত পানি পান করুন এবং Dr. Ayesha Rahman-এর সাথে ফলো-আপ করুন (ডাক্তারের ওভারভিউর জন্য প্রস্তুত)।`
    : `Summary (${fileName}): Values within reference range except mild borderline markers. Quick suggestion: Stay hydrated & follow up with Dr. Ayesha Rahman (ready for doctor overview).`;
}
