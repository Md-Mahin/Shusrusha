import { ArrowLeft, Construction } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

type PharmacySectionPlaceholderProps = { title: string };

export default function PharmacySectionPlaceholder({
  title,
}: PharmacySectionPlaceholderProps) {
  const { t } = useLanguage();
  return (
    <section className="bg-white border border-[#E7EFEB] rounded-2xl p-8 md:p-12 text-center">
      <div className="mx-auto w-fit rounded-2xl bg-[#E5F5EF] p-4 text-[#087F68]">
        <Construction size={28} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[#087F68] mt-5">
        {t("Pharmacy workspace", "ফার্মেসি ওয়ার্কস্পেস")}
      </p>
      <h1 className="text-2xl font-bold text-[#172D2A] mt-2">{t(title)}</h1>
      <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
        {t("This section is a placeholder for the pharmacy demo. Its full workflow will be added in a later step.", "এই অংশটি ফার্মেসি ডেমোর জন্য সংরক্ষিত। পরবর্তী ধাপে এর পূর্ণাঙ্গ কার্যক্রম যুক্ত করা হবে।")}
      </p>
      <Link
        to="/pharmacy"
        className="inline-flex items-center gap-2 mt-6 rounded-xl bg-[#087F68] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#066b58]"
      >
        <ArrowLeft size={16} /> {t("Back to dashboard", "ড্যাশবোর্ডে ফিরে যান")}
      </Link>
    </section>
  );
}
