import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Search, ChevronDown, Languages, FileText, Bell, Star } from "lucide-react";
import { NavLink } from "react-router-dom";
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
  const profileMenuId = useId();
  const popoverRef = useRef<HTMLElement>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    const onToggle = (ev: Event) => {
      const toggleEvent = ev as ToggleEvent;
      setIsProfileOpen(toggleEvent.newState === "open");
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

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
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-3 sm:px-4 py-2.5 flex-1 max-w-[200px] sm:max-w-[270px] md:max-w-[288px]">
          <Search size={18} className="text-gray-400 shrink-0" />
          <input
            placeholder={localizedPlaceholder}
            className="bg-transparent outline-none text-sm w-full min-w-0 text-gray-800 placeholder-gray-400"
          />
        </div>

        {role === "patient" && (
          <p className="hidden md:block text-sm font-medium text-gray-500 truncate">
            {t("Your healthcare, all in one place.")}
          </p>
        )}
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

        {role === "patient" ? (
          <div className="relative shrink-0">
            <button
              type="button"
              popoverTarget={profileMenuId}
              aria-expanded={isProfileOpen}
              aria-controls={profileMenuId}
              className="flex items-center gap-2.5 sm:gap-3 rounded-xl px-2 py-1.5 hover:bg-[#F5FAF8] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F68]"
            >
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-[#DFF5EE] flex items-center justify-center text-[#087F68] font-bold text-sm shrink-0"
              >
                {displayInitials}
              </div>

              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  {localizedName}
                </p>
                <p className="text-xs text-gray-400">{localizedType}</p>
              </div>

              <ChevronDown
                size={16}
                className={`text-gray-400 shrink-0 transition-transform duration-150 ${
                  isProfileOpen ? "rotate-180 text-[#087F68]" : ""
                }`}
              />
            </button>

            <nav
              ref={popoverRef}
              id={profileMenuId}
              popover="auto"
              aria-label={t("Patient quick links")}
              className="topbar-profile-popover w-56 bg-white border border-[#E7EFEB] shadow-lg"
            >
              <div className="p-2 space-y-1">
                <NavLink
                  to="/patient/medical-records"
                  onClick={() => popoverRef.current?.hidePopover()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? "bg-[#E5F5EF] text-[#087F68]"
                        : "text-gray-600 hover:bg-[#F5FAF8] hover:text-gray-800"
                    }`
                  }
                >
                  <FileText size={17} className="text-indigo-600 shrink-0" />
                  <span>{t("Medical Records")}</span>
                </NavLink>

                <NavLink
                  to="/patient/reminders"
                  onClick={() => popoverRef.current?.hidePopover()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? "bg-[#E5F5EF] text-[#087F68]"
                        : "text-gray-600 hover:bg-[#F5FAF8] hover:text-gray-800"
                    }`
                  }
                >
                  <Bell size={17} className="text-orange-500 shrink-0" />
                  <span>{t("Reminder")}</span>
                </NavLink>

                <NavLink
                  to="/patient/reviews"
                  onClick={() => popoverRef.current?.hidePopover()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? "bg-[#E5F5EF] text-[#087F68]"
                        : "text-gray-600 hover:bg-[#F5FAF8] hover:text-gray-800"
                    }`
                  }
                >
                  <Star size={17} className="text-yellow-500 shrink-0" />
                  <span>{t("Ratings & Reviews")}</span>
                </NavLink>
              </div>
            </nav>
          </div>
        ) : (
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
        )}
      </div>
    </header>
  );
}
