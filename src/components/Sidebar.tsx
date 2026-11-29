
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Ambulance,
  Pill,
  FileText,
  Bot,
  Settings,
  LogOut,
  Store
} from "lucide-react";
import logo from "../assets/Logo.jpg";

const patientLinks = [
  { name: "Dashboard", path: "/patient", icon: LayoutDashboard },
  { name: "Emergency", path: "/patient/emergency", icon: Ambulance },
  { name: "Pharmacies", path: "/patient/pharmacies", icon: Pill },
  { name: "Medical Records", path: "/patient/medical-records", icon: FileText },
  { name: "AI Assistant", path: "/patient/ai-assistant", icon: Bot },
];

const pharmacyLinks = [
  { name: "Inventory", path: "/pharmacy", icon: LayoutDashboard },
];

type SidebarProps = {
  area?: "patient" | "pharmacy";
};

export default function Sidebar({ area = "patient" }: SidebarProps) {
  const navigate = useNavigate();
  const links = area === "pharmacy" ? pharmacyLinks : patientLinks;

  return (
    <aside className="hidden md:flex w-64 min-h-screen bg-white border-r border-[#E7EFEB] flex-col p-5">
      <div className="flex items-center gap-3 mb-10">
        <img src={logo} alt="Shusrusha logo" className="h-20 w-40 object-contain object-left" />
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
        {area === "patient" && (
          <NavLink
            to="/pharmacy"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
                isActive ? "bg-[#E5F5EF] text-[#087F68]" : "text-gray-500 hover:bg-gray-50"
              }`
            }
          >
            <Store size={19} /> Pharmacy Portal
          </NavLink>
        )}
      </nav>

      <div className="mt-auto space-y-2">
        <NavLink
          to={area === "pharmacy" ? "/pharmacy/settings" : "/patient/settings"}
          className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl text-sm ${isActive ? "bg-[#E5F5EF] text-[#087F68]" : "text-gray-500 hover:bg-gray-50"}`}
        >
          <Settings size={19} /> Settings
        </NavLink>

        <button
          onClick={() => navigate("/signed-out")}
          className="flex items-center gap-3 px-3 py-3 text-sm text-red-500 hover:bg-red-50 rounded-xl w-full text-left"
        >
          <LogOut size={19} /> Logout
        </button>
      </div>
    </aside>
  );
}
