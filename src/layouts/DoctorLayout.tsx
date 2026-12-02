import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Settings,
  LogOut,
  Stethoscope
} from "lucide-react";
import Topbar from "../components/Topbar";
import PortalNavigation from "../components/PortalNavigation";
import FloatingAIAssistant from "../components/FloatingAIAssistant";
import logo from "../assets/Logo.jpg";
import { useLanguage } from "../context/LanguageContext";

const doctorLinks = [
  { name: "Clinical Dashboard", path: "/doctor", icon: LayoutDashboard },
  { name: "Appointments & Triage", path: "/doctor/appointments", icon: Calendar },
  { name: "E-Prescriptions", path: "/doctor/prescriptions", icon: FileText },
];

export default function DoctorLayout() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5FAF8] flex">
      {/* Doctor Sidebar */}
      <aside className="hidden md:flex w-64 h-screen sticky top-0 bg-white border-r border-[#E7EFEB] flex-col justify-between p-5 shrink-0 z-30">
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto pr-1">
          <Link
            to="/"
            className="flex flex-col items-start mb-8 shrink-0 hover:opacity-90 transition cursor-pointer"
            title={t("Go to initial page", "শুরুর পেজে যান")}
          >
            <img
              src={logo}
              alt="Shusrusha logo"
              className="h-16 w-36 object-contain object-left"
            />
            <div className="inline-flex items-center gap-1 px-2 py-0.5 mt-2 rounded-md bg-[#DFF5EE] text-[#087F68] text-[10px] font-bold">
              <Stethoscope size={12} />
              <span>{t("Doctor Portal")}</span>
            </div>
          </Link>

          <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3 shrink-0">
            {t("CLINICAL SUITE")}
          </p>

          <nav className="space-y-1">
            {doctorLinks.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/doctor"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "text-gray-600 hover:bg-[#F5FAF8] hover:text-[#087F68]"
                  }`
                }
              >
                <Icon size={18} />
                <span>{t(name)}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-[#E7EFEB] space-y-1">
          <NavLink
            to="/doctor/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-[#E5F5EF] text-[#087F68]"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <Settings size={18} />
            <span>{t("Settings")}</span>
          </NavLink>

          <button
            onClick={() => navigate("/signed-out")}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition cursor-pointer"
          >
            <LogOut size={18} />
            <span>{t("Sign Out")}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        <div className="sticky top-0 z-30">
          <Topbar
            accountName="Dr. Ayesha Rahman"
            accountType="Consultant Cardiologist"
            role="doctor"
            avatarInitials="AR"
            badge={
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#087F68] border border-emerald-200 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t("OPD Clinic: Active")}</span>
              </div>
            }
          />

          <PortalNavigation />
        </div>

        <main className="p-4 pb-20 md:p-6 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>

      <FloatingAIAssistant role="doctor" />
    </div>
  );
}
