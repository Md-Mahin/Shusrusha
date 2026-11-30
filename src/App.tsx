import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PatientLayout from "./layouts/PatientLayout";
import PatientDashboard from "./pages/PatientDashboard";
import Emergency from "./pages/Emergency";
import Pharmacies from "./pages/Pharmacies";
import MedicalRecords from "./pages/MedicalRecords";
import AIAssistant from "./pages/AIAssistant";
import HealthEducation from "./pages/HealthEducation";
import PharmacyDashboard from "./pages/PharmacyDashboard";
import SettingsPage from "./pages/Settings";
import SignedOut from "./pages/SignedOut";
import PharmacyLayout from "./layouts/PharmacyLayout";
import MedicineInventory from "./pages/MedicineInventory";
import RestockRequests from "./pages/RestockRequests";
import PharmacyOrders from "./pages/PharmacyOrders";
import SupplierLayout from "./layouts/SupplierLayout";
import SupplierDashboard from "./pages/SupplierDashboard";
import SupplierRequests from "./pages/SupplierRequests";
import SupplierInventory from "./pages/SupplierInventory";
import SupplierDemandAI from "./pages/SupplierDemandAI";
import SupplierBatchTracker from "./pages/SupplierBatchTracker";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PatientLayout />}>
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/emergency" element={<Emergency />} />
          <Route path="/patient/pharmacies" element={<Pharmacies />} />
          <Route path="/patient/medical-records" element={<MedicalRecords />} />
          <Route path="/patient/ai-assistant" element={<AIAssistant />} />
          <Route path="/patient/health-education" element={<HealthEducation />} />
          <Route path="/patient/settings" element={<SettingsPage />} />
        </Route>
        <Route path="/pharmacy" element={<PharmacyLayout />}>
          <Route index element={<PharmacyDashboard />} />
          <Route path="inventory" element={<MedicineInventory />} />
          <Route path="restock" element={<RestockRequests />} />
          <Route path="orders" element={<PharmacyOrders />} />
          <Route path="settings" element={<SettingsPage accountType="Pharmacy" />} />
        </Route>
        <Route path="/supplier" element={<SupplierLayout />}>
          <Route index element={<SupplierDashboard />} />
          <Route path="requests" element={<SupplierRequests />} />
          <Route path="inventory" element={<SupplierInventory />} />
          <Route path="demand-ai" element={<SupplierDemandAI />} />
          <Route path="batch-tracker" element={<SupplierBatchTracker />} />
          <Route path="settings" element={<SettingsPage accountType="Supplier" />} />
        </Route>
        <Route path="/signed-out" element={<SignedOut />} />
        <Route path="/" element={<Navigate to="/patient" replace />} />
        <Route path="*" element={<Navigate to="/patient" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
