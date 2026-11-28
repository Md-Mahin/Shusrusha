
import { Bell, Search, ChevronDown } from "lucide-react";

type TopbarProps = {
  accountName?: string;
  accountType?: string;
};

export default function Topbar({ accountName = "Mahin Ahmed", accountType = "Patient" }: TopbarProps) {
  return (
    <header className="h-[76px] bg-white border-b border-[#E7EFEB] flex items-center justify-between px-5 md:px-8">

      <div className="flex items-center gap-2 bg-[#F5FAF8] rounded-xl px-4 py-2.5 w-64">
        <Search size={18} className="text-gray-400" />
        <input
          placeholder="Search anything..."
          className="bg-transparent outline-none text-sm w-full"
        />
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-gray-500">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#DFF5EE] flex items-center justify-center text-[#087F68] font-bold">
            M
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              {accountName}
            </p>
            <p className="text-xs text-gray-400">{accountType}</p>
          </div>

          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>

    </header>
  );
}
