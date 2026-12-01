import { Link } from "react-router-dom";
import { Store } from "lucide-react";
import logo from "../assets/Logo.jpg";
import { useLanguage } from "../context/LanguageContext";

export default function SignedOut() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-[#F5FAF8] flex items-center justify-center p-5">
      <section className="w-full max-w-lg bg-white border border-[#E7EFEB] rounded-3xl p-8 text-center shadow-sm">
        <Link to="/" className="inline-block hover:opacity-90 transition cursor-pointer" title={t("Go to initial page", "শুরুর পেজে যান")}>
          <img src={logo} alt="Shusrusha logo" className="mx-auto h-11 w-11 rounded-xl object-contain" />
        </Link>
        <h1 className="mt-5 text-2xl font-bold text-[#172D2A]">{t("You’re signed out")}</h1>
        <p className="mt-2 text-sm text-gray-500">{t("This prototype has no connected login session. You can return to either demo workspace.", "এই প্রোটোটাইপে কোনো সক্রিয় লগইন সেশন নেই। আপনি যেকোনো ডেমো ওয়ার্কস্পেসে ফিরে যেতে পারেন।")}</p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/patient" className="rounded-xl bg-[#087F68] px-5 py-3 text-sm font-semibold text-white hover:bg-[#066b58]">{t("Patient workspace")}</Link>
          <Link to="/pharmacy" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7EFEB] px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"><Store size={17} /> {t("Pharmacy workspace")}</Link>
        </div>
      </section>
    </main>
  );
}
