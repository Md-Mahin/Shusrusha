import { NavLink } from "react-router-dom";
import { Pill, Truck, UserRound, Stethoscope, Ambulance } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const portals = [
  { name: "Patient Portal", path: "/patient", icon: UserRound },
  { name: "Doctor Portal", path: "/doctor", icon: Stethoscope },
  { name: "Pharmacy Portal", path: "/pharmacy", icon: Pill },
  { name: "Supplier Portal", path: "/supplier", icon: Truck },
  { name: "Ambulance Portal", path: "/ambulance", icon: Ambulance },
];

export default function PortalNavigation() {
  const { t } = useLanguage();

  return (
    <nav aria-label="Switch portal" className="bg-white border-b border-[#E7EFEB] px-4 md:px-8 py-3">
      <div className="flex items-center gap-2 overflow-x-auto">
        {portals.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-[#E5F5EF] text-[#087F68]"
                  : "text-gray-500 hover:bg-gray-50"
              }`
            }
          >
            <Icon size={17} />
            <span>{t(name)}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
