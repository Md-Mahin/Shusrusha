
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import PortalNavigation from "../components/PortalNavigation";
import MobileNavigation from "../components/MobileNavigation";

export default function PatientLayout() {
  return (
    <div className="min-h-screen bg-[#F5FAF8] flex">

      <Sidebar />

      <div className="flex-1 min-w-0">
        <div className="sticky top-0 z-30">
          <Topbar />
          <PortalNavigation />
        </div>

        <main className="p-5 pb-24 md:p-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>

      <MobileNavigation />

    </div>
  );
}
