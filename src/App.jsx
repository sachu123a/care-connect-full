
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Pages/Public/Home";
import About from "./Pages/Public/About";
import Services from "./Pages/Public/Services";
import Contact from "./Pages/Public/Contact";
import Login from "./Pages/Public/Login";
import Register from "./Pages/Public/Register";

import AdminDashboard from "./Pages/Admin/Dashboard";
import AdminUsers from "./Pages/Admin/Users";
import AdminCaregivers from "./Pages/Admin/Caregivers";
import AdminElderly from "./Pages/Admin/Elderly";
import AdminAppointments from "./Pages/Admin/Appointments";
import AdminPayments from "./Pages/Admin/Payments";
import AdminReports from "./Pages/Admin/Reports";
import AdminSettings from "./Pages/Admin/Settings";
import AdminCaregiverRequests from "./Pages/Admin/CaregiverRequests";
import AdminContactMessages from "./Pages/Admin/ContactMessages";

import CaregiverDashboard from "./Pages/Caregiver/Dashboard";
import CaregiverMyElderly from "./Pages/Caregiver/MyElderly";
import CaregiverCareSchedule from "./Pages/Caregiver/CareSchedule";
import CaregiverAppointments from "./Pages/Caregiver/Appointments";
import CaregiverProfile from "./Pages/Caregiver/Profile";

import ElderlyDashboard from "./Pages/Elderly/Dashboard";
import ElderlyBookAppointment from "./Pages/Elderly/BookAppointment";
import ElderlyCareSchedule from "./Pages/Elderly/CareSchedule";
import ElderlyMyCaregivers from "./Pages/Elderly/MyCaregivers";
import ElderlySubscriptionPlans from "./Pages/Elderly/SubscriptionPlans";
import ElderlyEmergencyDoctors from "./Pages/Elderly/EmergencyDoctors";
import ElderlyFamilyMembers from "./Pages/Elderly/FamilyMembers";
import ElderlyProfile from "./Pages/Elderly/Profile";

import PaymentSuccess from "./Pages/Public/PaymentSuccess";
import PaymentCancel from "./Pages/Public/PaymentCancel";

import FamilyConnectedElderly from "./Pages/Family/ConnectedElderly";
import FamilyDashboard from "./Pages/Family/FamilyDashboard";
import FamilyCaregivers from "./Pages/Family/CareGivers";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function ProtectedRoute({ roles, children }) {
  const token = localStorage.getItem("token");
  const user = readUser();

  if (!token || !user) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user.role)) {
    const home = {
      admin: "/admin/dashboard",
      caregiver: "/caregiver/dashboard",
      elderly: "/elderly/dashboard",
      family: "/family/dashboard",
    };

    return <Navigate to={home[user.role] || "/login"} replace />;
  }

  return children;
}

const allow = (roles, element) => (
  <ProtectedRoute roles={roles}>{element}</ProtectedRoute>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={allow(["admin"], <AdminDashboard />)}
        />

        <Route
          path="/admin/users"
          element={allow(["admin"], <AdminUsers />)}
        />

        <Route
          path="/admin/caregivers"
          element={allow(["admin"], <AdminCaregivers />)}
        />

        <Route
          path="/admin/elderly"
          element={allow(["admin"], <AdminElderly />)}
        />

        <Route
          path="/admin/appointments"
          element={allow(["admin"], <AdminAppointments />)}
        />

        <Route
          path="/admin/payments"
          element={allow(["admin"], <AdminPayments />)}
        />

        <Route
          path="/admin/contact-messages"
          element={allow(["admin"], <AdminContactMessages />)}
        />

        <Route
          path="/admin/reports"
          element={allow(["admin"], <AdminReports />)}
        />

        <Route
          path="/admin/settings"
          element={allow(["admin"], <AdminSettings />)}
        />

        <Route
          path="/admin/caregiver-requests"
          element={allow(["admin"], <AdminCaregiverRequests />)}
        />

        {/* CAREGIVER ROUTES */}
        <Route
          path="/caregiver/dashboard"
          element={allow(["caregiver"], <CaregiverDashboard />)}
        />

        <Route
          path="/caregiver/my-elderly"
          element={allow(["caregiver"], <CaregiverMyElderly />)}
        />

        <Route
          path="/caregiver/care-schedule"
          element={allow(["caregiver"], <CaregiverCareSchedule />)}
        />

        <Route
          path="/caregiver/appointments"
          element={allow(["caregiver"], <CaregiverAppointments />)}
        />

        <Route
          path="/caregiver/profile"
          element={allow(["caregiver"], <CaregiverProfile />)}
        />

        {/* ELDERLY ROUTES */}
        <Route
          path="/elderly/dashboard"
          element={allow(["elderly"], <ElderlyDashboard />)}
        />

        <Route
          path="/elderly/book-appointment"
          element={allow(["elderly"], <ElderlyBookAppointment />)}
        />

        <Route
          path="/elderly/care-schedule"
          element={allow(["elderly"], <ElderlyCareSchedule />)}
        />

        <Route
          path="/elderly/my-caregivers"
          element={allow(["elderly"], <ElderlyMyCaregivers />)}
        />

        <Route
          path="/elderly/subscription-plans"
          element={allow(["elderly"], <ElderlySubscriptionPlans />)}
        />

        <Route
          path="/elderly/emergency-doctors"
          element={allow(["elderly"], <ElderlyEmergencyDoctors />)}
        />

        <Route
          path="/elderly/family-members"
          element={allow(["elderly"], <ElderlyFamilyMembers />)}
        />

        <Route
          path="/elderly/profile"
          element={allow(["elderly"], <ElderlyProfile />)}
        />

        {/* FAMILY ROUTES */}
        <Route
          path="/family/connected-elderly"
          element={allow(["family"], <FamilyConnectedElderly />)}
        />

        <Route
          path="/family/dashboard"
          element={allow(["family"], <FamilyDashboard />)}
        />

        <Route
          path="/family/caregivers"
          element={allow(["family"], <FamilyCaregivers />)}
        />

        <Route
          path="/family/subscription-plans"
          element={allow(
            ["family"],
            <ElderlySubscriptionPlans portal="family" />
          )}
        />

        <Route
          path="/family/appointments"
          element={allow(
            ["family"],
            <ElderlyBookAppointment portal="family" />
          )}
        />

        {/* PAYMENT ROUTES */}
        <Route
          path="/subscription/success"
          element={allow(
            ["elderly", "family"],
            <PaymentSuccess type="subscription" />
          )}
        />

        <Route
          path="/subscription/cancel"
          element={allow(
            ["elderly", "family"],
            <PaymentCancel type="subscription" />
          )}
        />

        <Route
          path="/appointment/success"
          element={allow(
            ["elderly", "family"],
            <PaymentSuccess type="appointment" />
          )}
        />

        <Route
          path="/appointment/cancel"
          element={allow(
            ["elderly", "family"],
            <PaymentCancel type="appointment" />
          )}
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
