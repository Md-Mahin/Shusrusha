import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  Pill,
  Settings,
  ShoppingCart,
} from "lucide-react";
import PortalNavigation from "../components/PortalNavigation";
import MobileNavigation from "../components/MobileNavigation";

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
      <aside className="hidden md:flex w-64 min-h-screen bg-white border-r border-[#E7EFEB] flex-col p-5">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-[#087F68] text-white p-2 rounded-xl">
            <Pill size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#172D2A]">Shusrusha</h1>
            <p className="text-xs text-gray-400">Pharmacy Portal</p>
          </div>
        </div>

        <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3">
          Workspace
        </p>

        <nav className="space-y-2">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/pharmacy"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-[#E5F5EF] text-[#087F68]"
                    : "text-gray-500 hover:bg-gray-50"
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto space-y-2">
          <NavLink
            to="/pharmacy/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                isActive ? "bg-[#E5F5EF] text-[#087F68]" : "text-gray-500 hover:bg-gray-50"
              }`
            }
          >
            <Settings size={19} /> Settings
          </NavLink>
          <button
            onClick={() => navigate("/signed-out")}
            className="flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-xl w-full text-left"
          >
            <LogOut size={19} /> Logout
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
          <div
            aria-label="MediCare Pharmacy"
            className="w-10 h-10 rounded-full bg-[#E5F5EF] text-[#087F68] flex items-center justify-center font-bold"
          >
            MP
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
