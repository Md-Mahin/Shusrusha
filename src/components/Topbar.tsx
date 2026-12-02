import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Search, ChevronDown, Languages, FileText, Bell, Star, UserCog } from "lucide-react";
import { NavLink } from "react-router-dom";
import NotificationDropdown from "./NotificationDropdown";
import ProfileEditModal from "./ProfileEditModal";
import { useLanguage } from "../context/LanguageContext";
import {
  AVATAR_THEMES,
  PROFILE_UPDATED_EVENT,
  loadUserProfile,
  type PortalRole,
  type UserProfileData,
} from "../utils/userProfile";

type TopbarProps = {
  accountName?: string;
  accountType?: "Patient" | "Pharmacy" | "Supplier" | "Doctor" | "Ambulance" | string;
  role?: PortalRole;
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
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfileData>(() =>
    loadUserProfile(role, { accountName, accountType, avatarInitials })
  );

  useEffect(() => {
    setProfile(loadUserProfile(role, { accountName, accountType, avatarInitials }));
  }, [role, accountName, accountType, avatarInitials]);

  useEffect(() => {
    const onProfileUpdated = (ev: Event) => {
      const updated = (ev as CustomEvent<UserProfileData>).detail;
      if (updated && updated.role === role) {
        setProfile(updated);
      }
    };
    window.addEventListener(PROFILE_UPDATED_EVENT, onProfileUpdated);
    return () => window.removeEventListener(PROFILE_UPDATED_EVENT, onProfileUpdated);
  }, [role]);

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
    profile.avatarInitials ||
    avatarInitials ||
    (profile.accountName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "M");

  const theme = AVATAR_THEMES[profile.avatarTheme] ?? AVATAR_THEMES.emerald;
  const localizedName = t(profile.accountName);
  const localizedType = t(profile.accountType);
  const localizedPlaceholder = t(searchPlaceholder);

  const profileQuickLinks =
    role === "patient"
      ? [
          { to: "/patient/medical-records", label: "Medical Records", icon: FileText, iconClass: "text-indigo-600" },
          { to: "/patient/reminders", label: "Reminder", icon: Bell, iconClass: "text-orange-500" },
          { to: "/patient/reviews", label: "Ratings & Reviews", icon: Star, iconClass: "text-yellow-500" },
        ]
      : role === "ambulance"
      ? [
          { to: "/ambulance/reviews", label: "Patient Reviews", icon: Star, iconClass: "text-amber-500" },
        ]
      : [];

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
              বাংলা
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

        <div className="relative shrink-0">
          <button
            type="button"
            popoverTarget={profileMenuId}
            aria-expanded={isProfileOpen}
            aria-controls={profileMenuId}
            className="flex items-center gap-2.5 sm:gap-3 rounded-xl px-2 py-1.5 hover:bg-[#F5FAF8] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F68]"
          >
            {profile.avatarImage ? (
              <img
                src={profile.avatarImage}
                alt={localizedName}
                className="w-10 h-10 rounded-full object-cover border border-[#E7EFEB] shrink-0"
              />
            ) : (
              <div
                aria-hidden="true"
                className={`w-10 h-10 rounded-full ${theme.bgClass} ${theme.textClass} flex items-center justify-center font-bold text-sm shrink-0`}
              >
                {displayInitials}
              </div>
            )}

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
            aria-label={t("Account quick menu")}
            className="topbar-profile-popover w-56 bg-white border border-[#E7EFEB] shadow-lg"
          >
            <div className="p-2 space-y-1">
              {profileQuickLinks.map(({ to, label, icon: Icon, iconClass }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => popoverRef.current?.hidePopover()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? "bg-[#E5F5EF] text-[#087F68]"
                        : "text-gray-600 hover:bg-[#F5FAF8] hover:text-gray-800"
                    }`
                  }
                >
                  <Icon size={17} className={`${iconClass} shrink-0`} />
                  <span>{t(label)}</span>
                </NavLink>
              ))}

              {profileQuickLinks.length > 0 && (
                <div className="my-1 border-t border-[#EEF2F0]" />
              )}

              <button
                type="button"
                onClick={() => {
                  popoverRef.current?.hidePopover();
                  setIsEditModalOpen(true);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#087F68] hover:bg-[#E5F5EF] transition cursor-pointer text-left"
              >
                <UserCog size={17} className="shrink-0" aria-hidden="true" />
                <span>{t("Edit Profile Details")}</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      <ProfileEditModal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        profile={profile}
        onSaved={(updated) => setProfile(updated)}
      />
    </header>
  );
}
