
import type { ReactNode } from "react";
import { Search, ChevronDown } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";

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
  const displayInitials =
    avatarInitials ||
    (accountName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "M");

  return (
    <header className="h-[76px] bg-white border-b border-[#E7EFEB] flex items-center justify-between px-5 md:px-8">
      <div className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-2.5 w-64 md:w-72">
        <Search size={18} className="text-gray-400 shrink-0" />
        <input
          placeholder={searchPlaceholder}
          className="bg-transparent outline-none text-sm w-full text-gray-800 placeholder-gray-400"
        />
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        {badge}

        <NotificationDropdown role={role} />

        <div className="flex items-center gap-3">
          <div
            aria-label={accountName}
            className="w-10 h-10 rounded-full bg-[#DFF5EE] flex items-center justify-center text-[#087F68] font-bold text-sm shrink-0"
          >
            {displayInitials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-tight">
              {accountName}
            </p>
            <p className="text-xs text-gray-400">{accountType}</p>
          </div>

          <ChevronDown size={16} className="text-gray-400 shrink-0" />
        </div>
      </div>
    </header>
  );
}
