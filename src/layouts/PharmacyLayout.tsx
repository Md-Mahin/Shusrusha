import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
} from "lucide-react";
import PortalNavigation from "../components/PortalNavigation";
import MobileNavigation from "../components/MobileNavigation";
import NotificationDropdown from "../components/NotificationDropdown";
import logo from "../assets/Logo.jpg";

const links = [
  { name: "Dashboard", path: "/pharmacy", icon: LayoutDashboard },
  { name: "Inventory", path: "/pharmacy/inventory", icon: Package },
  { name: "Restock Requests", path: "/pharmacy/restock", icon: ShoppingCart },
  { name: "Orders", path: "/pharmacy/orders", icon: ClipboardList },
];

export default function PharmacyLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5FAF8] flex">
      <aside className="hidden md:flex w-64 h-screen sticky top-0 bg-white border-r border-[#E7EFEB] flex-col justify-between p-5 shrink-0 z-30">
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto pr-1">
          <div className="flex flex-col items-start mb-8 shrink-0">
            <img
              src={logo}
              alt="Shusrusha logo"
              className="h-16 w-36 object-contain object-left"
            />
            <p className="text-xs text-gray-400 mt-2">
              Pharmacy Portal
            </p>
          </div>

          <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3 shrink-0">
            Workspace
          </p>

          <nav className="space-y-1.5 shrink-0">
            {links.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/pharmacy"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${isActive
                    ? "bg-[#E5F5EF] text-[#087F68]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }`
                }
              >
                <Icon size={18} />
                <span>{name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="shrink-0 pt-4 border-t border-[#EEF2F0] space-y-1.5 mt-auto">
          <NavLink
            to="/pharmacy/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${isActive ? "bg-[#E5F5EF] text-[#087F68]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`
            }
          >
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
          <button
            onClick={() => navigate("/signed-out")}
            className="flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl w-full text-left transition"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <PortalNavigation />
        <header className="h-16 bg-white border-b border-[#E7EFEB] flex items-center justify-between px-5 md:px-8">
          <div>
            <p className="font-semibold text-[#172D2A]">MediCare Pharmacy</p>
            <p className="text-xs text-gray-400">Pharmacy workspace · Demo</p>
          </div>
          <div className="flex items-center gap-3.5">
            <NotificationDropdown role="pharmacy" />
            <div
              aria-label="MediCare Pharmacy"
              className="w-10 h-10 rounded-full bg-[#E5F5EF] text-[#087F68] flex items-center justify-center font-bold"
            >
              MP
            </div>
          </div>
        </header>

        <main className="p-5 pb-24 md:p-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
}
