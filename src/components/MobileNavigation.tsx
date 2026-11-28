import { NavLink, useLocation } from "react-router-dom";
import {
  Ambulance,
  Bot,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Package,
  Pill,
  ShoppingCart,
  UserRound,
} from "lucide-react";

const patientLinks = [
  { label: "Home", path: "/patient", icon: LayoutDashboard },
  { label: "Emergency", path: "/patient/emergency", icon: Ambulance },
  { label: "Pharmacy", path: "/patient/pharmacies", icon: Pill },
  { label: "Records", path: "/patient/medical-records", icon: FileText },
  { label: "AI", path: "/patient/ai-assistant", icon: Bot },
];

const pharmacyLinks = [
  { label: "Home", path: "/pharmacy", icon: LayoutDashboard },
  { label: "Inventory", path: "/pharmacy/inventory", icon: Package },
  { label: "Restock", path: "/pharmacy/restock", icon: ClipboardList },
  { label: "Orders", path: "/pharmacy/orders", icon: ShoppingCart },
];

const supplierLinks = [
  { label: "Supplier", path: "/supplier", icon: LayoutDashboard },
  { label: "Patient", path: "/patient", icon: UserRound },
  { label: "Pharmacy", path: "/pharmacy", icon: Pill },
];

export default function MobileNavigation() {
  const { pathname } = useLocation();
  const links = pathname.startsWith("/pharmacy")
    ? pharmacyLinks
    : pathname.startsWith("/supplier")
      ? supplierLinks
      : patientLinks;
  const gridColumns = links === pharmacyLinks
    ? "grid-cols-4"
    : links === supplierLinks
      ? "grid-cols-3"
      : "grid-cols-5";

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
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
