
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Ambulance,
  Stethoscope,
  Pill,
  GraduationCap,
  Droplets,
  HeartHandshake,
  Settings,
  LogOut
} from "lucide-react";
import logo from "../assets/Logo.jpg";
import { useLanguage } from "../context/LanguageContext";

const patientLinks = [
  { name: "Dashboard", path: "/patient", icon: LayoutDashboard, iconColor: "text-[#087F68]" },
  { name: "Emergency", path: "/patient/emergency", icon: Ambulance, iconColor: "text-red-600" },
  { name: "Checkup", path: "/patient/checkup", icon: Stethoscope, iconColor: "text-emerald-600" },
  { name: "Blood Bank", path: "/patient/blood-bank", icon: Droplets, iconColor: "text-rose-500" },
  { name: "Donations", path: "/patient/donations", icon: HeartHandshake, iconColor: "text-amber-600" },
  { name: "Pharmacies", path: "/patient/pharmacies", icon: Pill, iconColor: "text-blue-600" },
  { name: "Health Education", path: "/patient/health-education", icon: GraduationCap, iconColor: "text-teal-600" },
];

const pharmacyLinks = [
  { name: "Inventory", path: "/pharmacy", icon: LayoutDashboard, iconColor: "text-[#087F68]" },
];

type SidebarProps = {
  area?: "patient" | "pharmacy";
};

export default function Sidebar({ area = "patient" }: SidebarProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const links = area === "pharmacy" ? pharmacyLinks : patientLinks;

  return (
    <aside className="hidden md:flex w-64 h-screen sticky top-0 bg-white border-r border-[#E7EFEB] flex-col justify-between p-5 shrink-0 z-30">
      <div className="flex-1 min-h-0 flex flex-col overflow-y-auto pr-1">
        <Link to="/" className="flex items-center gap-3 mb-8 shrink-0 hover:opacity-90 transition cursor-pointer" title={t("Go to initial page", "শুরুর পেজে যান")}>
          <img src={logo} alt="Shusrusha logo" className="h-16 w-36 object-contain object-left" />
        </Link>

        <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3 shrink-0">
          {t("MAIN MENU")}
        </p>

        <nav className="space-y-1.5 shrink-0">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/patient"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-[#E5F5EF] text-[#087F68]"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }`
                }
              >
                <Icon size={18} className={item.iconColor} />
                <span>{t(item.name)}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="shrink-0 pt-4 border-t border-[#EEF2F0] space-y-1.5 mt-auto">
        <NavLink
          to={area === "pharmacy" ? "/pharmacy/settings" : "/patient/settings"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
              isActive ? "bg-[#E5F5EF] text-[#087F68]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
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
  );
}
