import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import PolicyForm from "../pages/PolicyForm";

import DashboardLayout from "../layouts/DashboardLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/add-policy" element={<PolicyForm />} />
        </Routes>
      </DashboardLayout>
    </BrowserRouter>
  );
}
