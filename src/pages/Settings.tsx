import { useState } from "react";
import { Bell, Check, Shield, UserRound } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type SettingsProps = { accountType?: "Patient" | "Pharmacy" | "Supplier" | "Doctor" | "Ambulance" | string };

export default function SettingsPage({ accountType = "Patient" }: SettingsProps) {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  function toggleNotifications() {
    setNotifications((current) => !current);
    setSaved(false);
  }

  return (
    <div className="max-w-3xl space-y-7">
      <div>
        <p className="text-sm text-gray-500">{t("Account preferences")}</p>
        <h1 className="text-3xl font-bold text-[#172D2A] mt-1">{t("Settings")}</h1>
        <p className="text-gray-500 mt-2">
          {t(
            `Manage preferences for this demo ${accountType.toLowerCase()} account.`,
            `এই ডেমো ${t(accountType)} অ্যাকাউন্টের পছন্দসমূহ পরিচালনা করুন।`
          )}
        </p>
      </div>

      <section className="bg-white border border-[#E7EFEB] rounded-2xl p-6 space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-[#E5F5EF] text-[#087F68]"><UserRound size={22} /></div>
          <div>
            <h2 className="font-bold text-gray-800">{t("Profile")}</h2>
            <p className="text-sm text-gray-500 mt-1">{t("Account type:", "অ্যাকাউন্টের ধরন:")} {t(accountType)}</p>
            <p className="text-xs text-gray-400 mt-2">{t("Profile editing will be available when account services are connected.", "অ্যাকাউন্ট সেবা যুক্ত হলে প্রোফাইল সম্পাদনা চালু হবে।")}</p>
          </div>
        </div>

        <div className="border-t border-[#EEF2F0]" />

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600"><Bell size={22} /></div>
            <div>
              <h2 className="font-bold text-gray-800">{t("Notifications")}</h2>
              <p className="text-sm text-gray-500 mt-1">{t("Show health and account reminders in this demo.", "এই ডেমোতে স্বাস্থ্য ও অ্যাকাউন্ট রিমাইন্ডার দেখান।")}</p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notifications}
            aria-label="Toggle notifications"
            onClick={toggleNotifications}
            className={`relative h-7 w-12 shrink-0 rounded-full transition ${notifications ? "bg-[#087F68]" : "bg-gray-300"}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${notifications ? "left-6" : "left-1"}`} />
          </button>
        </div>

        <div className="border-t border-[#EEF2F0]" />

        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-orange-50 text-orange-600"><Shield size={22} /></div>
          <div>
            <h2 className="font-bold text-gray-800">{t("Privacy & security")}</h2>
            <p className="text-sm text-gray-500 mt-1">{t("This prototype stores preference changes only in the current page session.", "এই প্রোটোটাইপ শুধুমাত্র বর্তমান সেশনের জন্য পরিবর্তন সংরক্ষণ করে।")}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="text-xs text-gray-400">{t("Demo settings are not synced to an account.", "ডেমো সেটিংস কোনো অ্যাকাউন্টে সিঙ্ক করা নেই।")}</p>
          <button onClick={() => setSaved(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#087F68] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#066b58]">
            {saved && <Check size={16} />}{saved ? t("Saved") : t("Save preferences")}
          </button>
        </div>
      </section>
    </div>
  );
}
