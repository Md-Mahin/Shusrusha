
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function PatientLayout() {
  return (
    <div className="min-h-screen bg-[#F5FAF8] flex">

      <Sidebar />

      <div className="flex-1 min-w-0">
        <Topbar />

        <main className="p-5 md:p-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
