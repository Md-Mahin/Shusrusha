import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PatientLayout from "./layouts/PatientLayout";
import PatientDashboard from "./pages/PatientDashboard";
import Emergency from "./pages/Emergency";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PatientLayout />}>
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/emergency" element={<Emergency />} />
          <Route path="/patient/pharmacies" element={<PatientDashboard />} />
          <Route path="/patient/medical-records" element={<PatientDashboard />} />
          <Route path="/patient/ai-assistant" element={<PatientDashboard />} />
        </Route>
        <Route path="/" element={<Navigate to="/patient" replace />} />
        <Route path="*" element={<Navigate to="/patient" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
