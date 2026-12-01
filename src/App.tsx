import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PatientLayout from "./layouts/PatientLayout";
import PatientDashboard from "./pages/PatientDashboard";
import Emergency from "./pages/Emergency";
import PatientCheckup from "./pages/PatientCheckup";
import Pharmacies from "./pages/Pharmacies";
import MedicalRecords from "./pages/MedicalRecords";
import PatientReminders from "./pages/PatientReminders";
import AIAssistant from "./pages/AIAssistant";
import HealthEducation from "./pages/HealthEducation";
import PatientReviews from "./pages/PatientReviews";
import EmergencyDonations from "./pages/EmergencyDonations";
import BloodBank from "./pages/BloodBank";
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

// Doctor Portal
import DoctorLayout from "./layouts/DoctorLayout";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorPrescriptions from "./pages/DoctorPrescriptions";
import DoctorReviews from "./pages/DoctorReviews";

// Ambulance Portal
import AmbulanceLayout from "./layouts/AmbulanceLayout";
import AmbulanceDashboard from "./pages/AmbulanceDashboard";
import AmbulanceTrips from "./pages/AmbulanceTrips";
import AmbulanceEquipment from "./pages/AmbulanceEquipment";
import AmbulanceReviews from "./pages/AmbulanceReviews";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Patient Portal */}
        <Route element={<PatientLayout />}>
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/emergency" element={<Emergency />} />
          <Route path="/patient/checkup" element={<PatientCheckup />} />
          <Route path="/patient/blood-bank" element={<BloodBank />} />
          <Route path="/patient/donations" element={<EmergencyDonations />} />
          <Route path="/patient/pharmacies" element={<Pharmacies />} />
          <Route path="/patient/medical-records" element={<MedicalRecords />} />
          <Route path="/patient/reminders" element={<PatientReminders />} />
          <Route path="/patient/reminder" element={<Navigate to="/patient/reminders" replace />} />
          <Route path="/patient/ai-assistant" element={<AIAssistant />} />
          <Route path="/patient/health-education" element={<HealthEducation />} />
          <Route path="/patient/reviews" element={<PatientReviews />} />
          <Route path="/patient/settings" element={<SettingsPage />} />
        </Route>

        {/* 2. Doctor Portal */}
        <Route path="/doctor" element={<DoctorLayout />}>
          <Route index element={<DoctorDashboard />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="prescriptions" element={<DoctorPrescriptions />} />
          <Route path="reviews" element={<DoctorReviews />} />
          <Route path="settings" element={<SettingsPage accountType="Doctor" />} />
        </Route>

        {/* 3. Pharmacy Portal */}
        <Route path="/pharmacy" element={<PharmacyLayout />}>
          <Route index element={<PharmacyDashboard />} />
          <Route path="inventory" element={<MedicineInventory />} />
          <Route path="restock" element={<RestockRequests />} />
          <Route path="orders" element={<PharmacyOrders />} />
          <Route path="settings" element={<SettingsPage accountType="Pharmacy" />} />
        </Route>

        {/* 4. Supplier Portal */}
        <Route path="/supplier" element={<SupplierLayout />}>
          <Route index element={<SupplierDashboard />} />
          <Route path="requests" element={<SupplierRequests />} />
          <Route path="inventory" element={<SupplierInventory />} />
          <Route path="demand-ai" element={<SupplierDemandAI />} />
          <Route path="batch-tracker" element={<SupplierBatchTracker />} />
          <Route path="settings" element={<SettingsPage accountType="Supplier" />} />
        </Route>

        {/* 5. Ambulance Portal */}
        <Route path="/ambulance" element={<AmbulanceLayout />}>
          <Route index element={<AmbulanceDashboard />} />
          <Route path="trips" element={<AmbulanceTrips />} />
          <Route path="equipment" element={<AmbulanceEquipment />} />
          <Route path="reviews" element={<AmbulanceReviews />} />
          <Route path="settings" element={<SettingsPage accountType="Ambulance" />} />
        </Route>

        <Route path="/signed-out" element={<SignedOut />} />
        <Route path="/" element={<Navigate to="/patient" replace />} />
        <Route path="*" element={<Navigate to="/patient" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
