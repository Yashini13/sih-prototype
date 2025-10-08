import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BeneficiaryPage from "./pages/BenificiaryPage";
import BeneficiaryLogin from "./components/LoginPages/BenificiaryLogin";
import StatePage from "./components/LoginPages/StatePage";
import CentrePage from "./pages/CentrePage";
import DashboardPage from "./pages/Dashboard";
import StatusPage from "./pages/Dashboard";
import GrievancesPage from "./pages/Griverence";
import ProfilePage from "./pages/ProfilePhoto";
import ApplicationForm from "./pages/ApplicationForm";
import ApplicationStatus from "./pages/ApplicationStatus";
import AdvancedStatusPage from "./pages/AdvancedStatus";
//import MyProfile from "./pages/myProfile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/beneficiary" element={<BeneficiaryPage />}>
          <Route index element={<DashboardPage />} />
          <Route path="status" element={<StatusPage />} />
          <Route path="grievances" element={<GrievancesPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="application" element={<ApplicationForm />} />
          <Route path="applicationstatus" element={<ApplicationStatus />}>
          </Route>
          
          {/* <Route path="profile" element={<MyProfile/>} /> */}
        </Route>
      <Route path="/beneficiary-login" element={<BeneficiaryLogin />} />
      <Route path="/state" element={<StatePage />} />
      <Route path="/centre" element={<CentrePage />} />
      <Route path="advanced-status" element={<AdvancedStatusPage />} />

    </Routes>
  );
}
