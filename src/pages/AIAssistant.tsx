
import { useState } from "react";
import AIAssistantAnimation from "../components/AIAssistantAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  Bot,
  Send,
  Sparkles,
  FileText,
  HeartPulse,
  AlertTriangle,
  User,
  ShieldCheck,
  Upload
} from "lucide-react";

const suggestions = [
  "Explain my blood test report",
  "What does blood pressure mean?",
  "How can I organize my health records?"
];

export default function AIAssistant() {
  const { t, isBn } = useLanguage();
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([]);

  function handleSend(text = message) {
    if (!text.trim()) return;

    setConversation((previous) => [
      ...previous,
      { role: "user", text: text.trim() },
      {
        role: "assistant",
        text: isBn
          ? "এটি একটি প্রদর্শনী উত্তর। AI অ্যাসিস্ট্যান্ট এখনো লাইভ সার্ভারে সংযুক্ত নয়। পূর্ণাঙ্গ সংস্করণে এখানে আপনার স্বাস্থ্য তথ্য ও মেডিকেল রিপোর্টের সারসংক্ষেপ প্রদান করা হবে।"
          : "This is a demonstration response. The AI assistant is not connected yet. During the development phase, this area will provide carefully designed health information and medical report summaries."
      }
    ]);

    setMessage("");
  }

  return (
    <div className="space-y-7">
      {/* 0. Top Animated AI Diagnostic Co-Pilot Banner */}
      <AIAssistantAnimation />

      <div>
        <p className="text-sm text-gray-500">{t("Smart Healthcare")}</p>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">
          {t("AI Clinical Assistant")}
        </h1>
        <p className="text-gray-500 mt-2">
          {t("Explore your health information with Shusrusha.")}
        </p>
      </div>

      <div className="bg-[#087F68] rounded-3xl p-7 md:p-9 text-white">
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-white/15 p-3 rounded-xl">
            <Sparkles size={25} />
          </div>
          <span className="text-sm font-semibold text-green-100">
            {t("SHUSRUSHA AI", "শুশ্রূষা এআই")}
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold max-w-xl">
          {t("Your health information, easier to understand.")}
        </h2>

        <p className="text-green-100 mt-3 text-sm max-w-xl leading-relaxed">
          {t("Get help understanding medical terminology, organizing reports, and preparing questions for your healthcare provider.", "চিকিৎসা পরিভাষা বোঝা, রিপোর্ট গোছানো এবং ডাক্তারের জন্য প্রশ্ন প্রস্তুতে সহায়তা নিন।")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <FileText className="text-[#087F68]" size={23} />
          <h3 className="font-semibold mt-4">{t("Report Summarization")}</h3>
          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
            {t("Understand important information in medical reports.", "মেডিকেল রিপোর্টের গুরুত্বপূর্ণ তথ্য সহজে বুঝুন।")}
          </p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <HeartPulse className="text-blue-600" size={23} />
          <h3 className="font-semibold mt-4">{t("Health Education")}</h3>
          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
            {t("Learn about common health terms and concepts.", "সাধারণ স্বাস্থ্যবিষয়ক পরিভাষা ও ধারণা সম্পর্কে জানুন।")}
          </p>
        </div>

        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5">
          <ShieldCheck className="text-orange-500" size={23} />
          <h3 className="font-semibold mt-4">{t("Responsible Guidance")}</h3>
          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
            {t("Support conversations with qualified healthcare professionals.", "দক্ষ চিকিৎসকদের সাথে পরামর্শের জন্য সহায়ক তথ্য।")}
          </p>
        </div>
      </div>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl overflow-hidden">

        <div className="p-5 border-b border-[#E7EFEB] flex items-center gap-3">
          <div className="bg-[#E5F5EF] text-[#087F68] p-2.5 rounded-xl">
            <Bot size={23} />
          </div>

          <div>
            <h3 className="font-bold text-gray-800">{t("Chat with Shusrusha AI", "শুশ্রূষা এআই-এর সাথে চ্যাট করুন")}</h3>
            <p className="text-xs text-gray-400">
              {t("Interactive interface demonstration", "ইন্টারেক্টিভ ইন্টারফেস প্রদর্শনী")}
            </p>
          </div>

          <span className="ml-auto text-xs bg-orange-50 text-orange-600 px-3 py-2 rounded-lg">
            {t("Demo mode", "ডেমো মোড")}
          </span>
        </div>

        <div className="p-5 md:p-7 min-h-[300px] space-y-5">

          {conversation.length === 0 && (
            <div className="text-center max-w-md mx-auto py-8">
              <div className="bg-[#E5F5EF] text-[#087F68] p-4 rounded-2xl inline-block">
                <Bot size={35} />
              </div>

              <h3 className="font-bold text-gray-800 mt-4">
                {t("Hello! How can I help you?", "হ্যালো! আমি আপনাকে কীভাবে সাহায্য করতে পারি?")}
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                {t("Choose a sample prompt to explore this prototype.", "এই প্রোটোটাইপটি দেখতে নিচের একটি নমুনা প্রশ্ন নির্বাচন করুন।")}
              </p>

              <div className="flex flex-col gap-2 mt-6">
                {suggestions.map((suggestion) => {
                  const localizedSuggestion =
                    suggestion === "Explain my blood test report"
                      ? t(suggestion, "আমার রক্ত পরীক্ষার রিপোর্টটি বুঝিয়ে দিন")
                      : suggestion === "What does blood pressure mean?"
                      ? t(suggestion, "রক্তচাপ বা ব্লাড প্রেসার বলতে কী বোঝায়?")
                      : t(suggestion, "আমি কীভাবে আমার স্বাস্থ্য রেকর্ড গুছিয়ে রাখব?");
                  return (
                    <button
                      key={suggestion}
                      onClick={() => handleSend(localizedSuggestion)}
                      className="text-left text-sm border border-[#E7EFEB] hover:bg-[#F5FAF8] p-3 rounded-xl text-gray-600 transition"
                    >
                      {localizedSuggestion}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {conversation.map((item, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                item.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {item.role === "assistant" && (
                <div className="bg-[#E5F5EF] text-[#087F68] p-2 rounded-xl h-fit">
                  <Bot size={19} />
                </div>
              )}

              <div
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  item.role === "user"
                    ? "bg-[#087F68] text-white"
                    : "bg-[#F5FAF8] text-gray-700"
                }`}
              >
                {item.text}
              </div>

              {item.role === "user" && (
                <div className="bg-blue-50 text-blue-600 p-2 rounded-xl h-fit">
                  <User size={19} />
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-[#E7EFEB] flex items-center gap-3"
        >
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={t("Ask a health-related question...", "স্বাস্থ্যবিষয়ক যেকোনো প্রশ্ন করুন...")}
            className="flex-1 min-w-0 bg-[#F5FAF8] rounded-xl px-4 py-3 outline-none text-sm"
          />

          <label
            className="bg-[#E5F5EF] hover:bg-[#d2efe5] text-[#087F68] px-3 py-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 transition"
            title={t("Upload lab report for AI summary & doctor overview", "AI সারসংক্ষেপ ও ডাক্তারের ওভারভিউর জন্য ল্যাব রিপোর্ট আপলোড করুন")}
          >
            <Upload size={16} />
            <span className="hidden sm:inline">{t("Lab Report", "ল্যাব রিপোর্ট")}</span>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setConversation((prev) => [
                  ...prev,
                  {
                    role: "user",
                    text: isBn ? `ল্যাব রিপোর্ট আপলোড করা হয়েছে: ${file.name}` : `Uploaded lab report: ${file.name}`
                  },
                  {
                    role: "assistant",
                    text: isBn
                      ? `সারসংক্ষেপ (${file.name}): অধিকাংশ মান স্বাভাবিক সীমার মধ্যে রয়েছে, কিছু সূচক সামান্য বর্ডারলাইন। দ্রুত পরামর্শ: পর্যাপ্ত পানি পান করুন এবং Dr. Ayesha Rahman-এর সাথে ফলো-আপ করুন (ডাক্তারের ওভারভিউর জন্য প্রস্তুত)।`
                      : `Summary (${file.name}): Values within reference range except mild borderline markers. Quick suggestion: Stay hydrated & follow up with Dr. Ayesha Rahman (ready for doctor overview).`,
                  },
                ]);
                e.target.value = "";
              }}
            />
          </label>

          <button
            type="submit"
            disabled={!message.trim()}
            className="bg-[#087F68] text-white p-3 rounded-xl disabled:opacity-40"
          >
            <Send size={19} />
          </button>
        </form>
      </section>

      <div className="flex items-start gap-3 bg-orange-50 border border-orange-100 rounded-xl p-4">
        <AlertTriangle size={19} className="text-orange-600 shrink-0 mt-0.5" />
        <p className="text-xs text-orange-800 leading-relaxed">
          {isBn ? (
            <>
              <strong>চিকিৎসা নিরাপত্তাবিষয়ক নোটিশ:</strong> এটি শুধুমাত্র একটি UI প্রদর্শনী, সরাসরি চিকিৎসাসেবা নয়। এটি রিপোর্ট বিশ্লেষণ বা রোগ নির্ণয় করে না। জরুরি উপসর্গের জন্য দ্রুত বিশেষজ্ঞ চিকিৎসকের শরণাপন্ন হোন।
            </>
          ) : (
            <>
              <strong>Medical safety notice:</strong> This is a UI demonstration,
              not a medical advice service. It does not analyze reports or diagnose
              conditions. For urgent symptoms, seek immediate professional care.
            </>
          )}
        </p>
      </div>

    </div>
  );
}
