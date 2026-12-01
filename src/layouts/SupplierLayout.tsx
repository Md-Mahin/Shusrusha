import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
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
import Topbar from "../components/Topbar";
import PortalNavigation from "../components/PortalNavigation";
import MobileNavigation from "../components/MobileNavigation";
import logo from "../assets/Logo.jpg";
import { useLanguage } from "../context/LanguageContext";

const supplierLinks = [
  { name: "Dashboard", path: "/supplier", icon: LayoutDashboard },
  { name: "Restock Requests", path: "/supplier/requests", icon: ClipboardList },
  { name: "Wholesale Inventory", path: "/supplier/inventory", icon: Package },
  { name: "AI Demand Forecast", path: "/supplier/demand-ai", icon: TrendingUp },
  { name: "Batch & Expiry Tracker", path: "/supplier/batch-tracker", icon: CalendarClock },
];

export default function SupplierLayout() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5FAF8] flex">
      {/* Fixed Left Sidebar */}
      <aside className="hidden md:flex w-64 h-screen sticky top-0 bg-white border-r border-[#E7EFEB] flex-col justify-between p-5 shrink-0 z-30">
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto pr-1">
          <Link
            to="/"
            className="flex flex-col items-start mb-6 shrink-0 hover:opacity-90 transition cursor-pointer"
            title={t("Go to initial page", "শুরুর পেজে যান")}
          >
            <img
              src={logo}
              alt="Shusrusha logo"
              className="h-16 w-36 object-contain object-left"
            />
            <div className="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E5F5EF] text-[#087F68] text-xs font-semibold">
              <Truck size={13} />
              <span>{t("Supplier Portal")}</span>
            </div>
          </Link>

          <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3 shrink-0">
            {t("Wholesale Hub")}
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
                <span>{t(name)}</span>
              </NavLink>
            ))}
          </nav>

          {/* AI Highlight Badge */}
          <div className="mt-5 p-3.5 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#087F68]">
              <Sparkles size={14} />
              <span>{t("Demand Intelligence")}</span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1 leading-snug">
              {t("Predictive restocking active for 4 Dhaka pharmacy clusters.")}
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
            <span>{t("Settings")}</span>
          </NavLink>
          <button
            onClick={() => navigate("/signed-out")}
            className="flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl w-full text-left transition"
          >
            <LogOut size={18} />
            <span>{t("Logout")}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Scrollable) */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="sticky top-0 z-30">
          <Topbar
            role="supplier"
            accountName="HealthCare Distributors"
            accountType="Supplier"
            avatarInitials="HD"
            badge={
              <span className="hidden sm:inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 shrink-0">
                {t("DGDA License: #WH-8842")}
              </span>
            }
            searchPlaceholder="Search inventory, wholesale batches, restock..."
          />
          <PortalNavigation />
        </div>

        <main className="p-5 pb-24 md:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <MobileNavigation />
    </div>
  );
}
