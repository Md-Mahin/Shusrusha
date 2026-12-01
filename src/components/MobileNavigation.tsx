import { NavLink, useLocation } from "react-router-dom";
import {
  Ambulance,
  Bot,
  CalendarClock,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Package,
  Pill,
  ShoppingCart,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const patientLinks = [
  { label: "Home", path: "/patient", icon: LayoutDashboard },
  { label: "Emergency", path: "/patient/emergency", icon: Ambulance },
  { label: "Checkup", path: "/patient/checkup", icon: Stethoscope },
  { label: "Pharmacy", path: "/patient/pharmacies", icon: Pill },
  { label: "Records", path: "/patient/medical-records", icon: FileText },
  { label: "AI", path: "/patient/ai-assistant", icon: Bot },
  { label: "Learn", path: "/patient/health-education", icon: GraduationCap },
];

const pharmacyLinks = [
  { label: "Home", path: "/pharmacy", icon: LayoutDashboard },
  { label: "Inventory", path: "/pharmacy/inventory", icon: Package },
  { label: "Restock", path: "/pharmacy/restock", icon: ClipboardList },
  { label: "Orders", path: "/pharmacy/orders", icon: ShoppingCart },
];

const supplierLinks = [
  { label: "Home", path: "/supplier", icon: LayoutDashboard },
  { label: "Requests", path: "/supplier/requests", icon: ClipboardList },
  { label: "Inventory", path: "/supplier/inventory", icon: Package },
  { label: "Demand AI", path: "/supplier/demand-ai", icon: TrendingUp },
  { label: "Batches", path: "/supplier/batch-tracker", icon: CalendarClock },
];

export default function MobileNavigation() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const links = pathname.startsWith("/pharmacy")
    ? pharmacyLinks
    : pathname.startsWith("/supplier")
      ? supplierLinks
      : patientLinks;
  const gridColumns =
    links === pharmacyLinks
      ? "grid-cols-4"
      : links === supplierLinks
        ? "grid-cols-5"
        : "grid-cols-6";

  return (
    <nav aria-label="Portal navigation" className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E7EFEB] md:hidden">
      <div className={`grid ${gridColumns}`}>
        {links.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/patient" || path === "/pharmacy" || path === "/supplier"}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-3 text-xs ${
                isActive ? "text-[#087F68]" : "text-gray-500"
              }`
            }
          >
            <Icon size={20} />
            <span>{t(label)}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
