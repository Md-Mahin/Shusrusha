import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  CalendarClock,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Sparkles,
  TrendingUp,
  Truck,
} from "lucide-react";
import PortalNavigation from "../components/PortalNavigation";
import MobileNavigation from "../components/MobileNavigation";
import NotificationDropdown from "../components/NotificationDropdown";
import DeployVersionBadge from "../components/DeployVersionBadge";
import logo from "../assets/Logo.jpg";

const supplierLinks = [
  { name: "Dashboard", path: "/supplier", icon: LayoutDashboard },
  { name: "Restock Requests", path: "/supplier/requests", icon: ClipboardList },
  { name: "Wholesale Inventory", path: "/supplier/inventory", icon: Package },
  { name: "AI Demand Forecast", path: "/supplier/demand-ai", icon: TrendingUp },
  { name: "Batch & Expiry Tracker", path: "/supplier/batch-tracker", icon: CalendarClock },
];

export default function SupplierLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5FAF8] flex">
      {/* Fixed Left Sidebar */}
      <aside className="hidden md:flex w-64 h-screen sticky top-0 bg-white border-r border-[#E7EFEB] flex-col justify-between p-5 shrink-0 z-30">
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto pr-1">
          <div className="flex flex-col items-start mb-6 shrink-0">
            <img
              src={logo}
              alt="Shusrusha logo"
              className="h-16 w-36 object-contain object-left"
            />
            <div className="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E5F5EF] text-[#087F68] text-xs font-semibold">
              <Truck size={13} />
              <span>Supplier Portal</span>
            </div>
          </div>

          <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3 shrink-0">
            Wholesale Hub
          </p>

          <nav className="space-y-1.5 shrink-0">
            {supplierLinks.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/supplier"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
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

          {/* AI Highlight Badge */}
          <div className="mt-5 p-3.5 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#087F68]">
              <Sparkles size={14} />
              <span>Demand Intelligence</span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1 leading-snug">
              Predictive restocking active for 4 Dhaka pharmacy clusters.
            </p>
          </div>
        </div>

        {/* Fixed Bottom Utility Menu */}
        <div className="shrink-0 pt-4 border-t border-[#EEF2F0] space-y-1.5 mt-auto">
          <NavLink
            to="/supplier/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-[#E5F5EF] text-[#087F68]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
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
          <DeployVersionBadge />
        </div>
      </aside>

      {/* Main Content Area (Scrollable) */}
      <div className="flex-1 min-w-0 flex flex-col">
        <PortalNavigation />
        <header className="h-16 bg-white border-b border-[#E7EFEB] flex items-center justify-between px-5 md:px-8 shrink-0">
          <div>
            <p className="font-semibold text-[#172D2A] text-sm md:text-base">
              HealthCare Distributors
            </p>
            <p className="text-xs text-gray-400">
              Central Depot (Mitford & Tejgaon) · Verified Wholesaler
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
              DGDA License: #WH-8842
            </span>
            <NotificationDropdown role="supplier" />
            <div
              aria-label="HealthCare Distributors"
              className="w-10 h-10 rounded-full bg-[#E5F5EF] text-[#087F68] flex items-center justify-center font-bold text-sm shadow-sm"
            >
              HD
            </div>
          </div>
        </header>

        <main className="p-5 pb-24 md:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <MobileNavigation />
    </div>
  );
}
