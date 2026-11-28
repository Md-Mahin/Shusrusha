
import { NavLink } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  Ambulance,
  Pill,
  FileText,
  Bot,
  Settings,
  LogOut
} from "lucide-react";

const links = [
  { name: "Dashboard", path: "/patient", icon: LayoutDashboard },
  { name: "Emergency", path: "/patient/emergency", icon: Ambulance },
  { name: "Pharmacies", path: "/patient/pharmacies", icon: Pill },
  { name: "Medical Records", path: "/patient/medical-records", icon: FileText },
  { name: "AI Assistant", path: "/patient/ai-assistant", icon: Bot },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 min-h-screen bg-white border-r border-[#E7EFEB] flex-col p-5">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-[#087F68] p-2.5 rounded-xl">
          <HeartPulse className="text-white" size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-[#087F68]">Shusrusha</h1>
          <p className="text-xs text-gray-400">Healthcare simplified</p>
        </div>
      </div>

      <p className="text-xs font-semibold text-gray-400 mb-4 px-3">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/patient"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-[#E5F5EF] text-[#087F68]"
                    : "text-gray-500 hover:bg-gray-50"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto space-y-2">
        <button className="flex items-center gap-3 px-3 py-3 text-sm text-gray-500">
          <Settings size={19} /> Settings
        </button>

        <button className="flex items-center gap-3 px-3 py-3 text-sm text-red-500">
          <LogOut size={19} /> Logout
        </button>
      </div>
    </aside>
  );
}
