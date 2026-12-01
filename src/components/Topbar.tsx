import type { ReactNode } from "react";
import { Search, ChevronDown, Languages } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import { useLanguage } from "../context/LanguageContext";

type TopbarProps = {
  accountName?: string;
  accountType?: "Patient" | "Pharmacy" | "Supplier" | "Doctor" | "Ambulance" | string;
  role?: "patient" | "pharmacy" | "supplier" | "doctor" | "ambulance";
  avatarInitials?: string;
  badge?: ReactNode;
  searchPlaceholder?: string;
};

export default function Topbar({
  accountName = "Mahin",
  accountType = "Patient",
  role = "patient",
  avatarInitials,
  badge,
  searchPlaceholder = "Search anything...",
}: TopbarProps) {
  const { lang, toggleLang, t } = useLanguage();

  const displayInitials =
    avatarInitials ||
    (accountName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "M");

  const localizedName = t(accountName);
  const localizedType = t(accountType);
  const localizedPlaceholder = t(searchPlaceholder);

  return (
    <header className="relative z-20 h-[76px] bg-white border-b border-[#E7EFEB] flex items-center justify-between gap-3 px-4 md:px-8">
      <div className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-3 sm:px-4 py-2.5 flex-1 max-w-[200px] sm:max-w-[270px] md:max-w-[288px]">
        <Search size={18} className="text-gray-400 shrink-0" />
        <input
          placeholder={localizedPlaceholder}
          className="bg-transparent outline-none text-sm w-full min-w-0 text-gray-800 placeholder-gray-400"
        />
      </div>

      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
        {badge}

        {/* Modern BN/EN Language Toggle Button (Left of Notification Bell) */}
        <button
          type="button"
          onClick={toggleLang}
          aria-label={
            lang === "en"
              ? "Switch language to Bangla"
              : "Switch language to English"
          }
          title={
            lang === "en"
              ? "বাংলায় পরিবর্তন করুন (Switch to Bangla)"
              : "Switch to English (ইংরেজিতে দেখুন)"
          }
          className="inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-3 rounded-xl bg-[#F5FAF8] hover:bg-[#E5F5EF] border border-[#E7EFEB] hover:border-[#087F68]/30 text-xs font-bold transition-all cursor-pointer shrink-0 select-none shadow-2xs"
        >
          <Languages size={15} className="text-[#087F68] shrink-0" />
          <span className="inline-flex items-center rounded-lg bg-white border border-[#E7EFEB] p-0.5 text-[11px] leading-none">
            <span
              className={`px-1.5 py-0.5 rounded-md transition-colors ${
                lang === "bn"
                  ? "bg-[#087F68] text-white font-bold"
                  : "text-gray-500 font-semibold"
              }`}
            >
              BN
            </span>
            <span className="text-gray-300 px-0.5 select-none">/</span>
            <span
              className={`px-1.5 py-0.5 rounded-md transition-colors ${
                lang === "en"
                  ? "bg-[#087F68] text-white font-bold"
                  : "text-gray-500 font-semibold"
              }`}
            >
              EN
            </span>
          </span>
        </button>

        <NotificationDropdown role={role} />

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            aria-label={localizedName}
            className="w-10 h-10 rounded-full bg-[#DFF5EE] flex items-center justify-center text-[#087F68] font-bold text-sm shrink-0"
          >
            {displayInitials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-tight">
              {localizedName}
            </p>
            <p className="text-xs text-gray-400">{localizedType}</p>
          </div>

          <ChevronDown size={16} className="text-gray-400 shrink-0 hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
