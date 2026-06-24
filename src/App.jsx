import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Documents from "./pages/Documents";
import PPE from "./pages/PPE";
import SafetyViolations from "./pages/SafetyViolations";
import ManagementDashboard from "./pages/ManagementDashboard";
import PPEMonitoring from "./pages/PPEMonitoring";
import PassportVisaTracker from "./pages/PassportVisaTracker";

import AdminDashboard from "./pages/AdminDashboard";
import EmployeeManagement from "./pages/EmployeeManagement";
import PPEManagement from "./pages/PPEManagement";
import UserManagement from "./pages/UserManagement";
import Reports from "./pages/Reports";

import NotFound from "./pages/NotFound";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ViolationMonitoring from "./pages/ViolationMonitoring";
import ViolationManagement from "./pages/ViolationManagement";
import EmployeeDirectory from "./pages/EmployeeDirectory";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* Protected Layout */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={[
                "employee",
                "management",
                "admin",
              ]}
            >
              <MainLayout />
            </ProtectedRoute>
          }
        >

          {/* =========================
              EMPLOYEE MODULE
          ========================= */}

          <Route
  path="/dashboard"
  element={<Dashboard />}
/>

<Route
  path="/profile"
  element={<Profile />}
/>

<Route
  path="/documents"
  element={<Documents />}
/>

<Route
  path="/ppe"
  element={<PPE />}
/>

<Route
  path="/safety-violations"
  element={<SafetyViolations />}
/>

          {/* =========================
              MANAGEMENT MODULE
          ========================= */}

          <Route
            path="/management-dashboard"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "management",
                ]}
              >
                <ManagementDashboard />
              </ProtectedRoute>
            }
          />

          <Route
  path="/violation-monitoring"
  element={
    <ProtectedRoute
      allowedRoles={[
        "management",
      ]}
    >
      <ViolationMonitoring />
    </ProtectedRoute>
  }
/>

          <Route
            path="/ppe-monitoring"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "management",
                ]}
              >
                <PPEMonitoring />
              </ProtectedRoute>
            }
          />

          <Route
            path="/passport-visa-tracker"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "management",
                ]}
              >
                <PassportVisaTracker />
              </ProtectedRoute>
            }
          />

          {/* =========================
              ADMIN MODULE
          ========================= */}

          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "admin",
                ]}
              >
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employee-management"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "admin",
                ]}
              >
                <EmployeeManagement />
              </ProtectedRoute>
            }
          />
          <Route
  path="/employee-directory"
  element={
    <ProtectedRoute
      allowedRoles={[
        "management",
      ]}
    >
      <EmployeeDirectory />
    </ProtectedRoute>
  }
/>

          <Route
            path="/ppe-management"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "admin",
                ]}
              >
                <PPEManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/user-management"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "admin",
                ]}
              >
                <UserManagement />
              </ProtectedRoute>
            }
          />
<Route
  path="/violation-management"
  element={
    <ProtectedRoute
      allowedRoles={[
        "admin",
      ]}
    >
      <ViolationManagement />
    </ProtectedRoute>
  }
/>
          <Route
            path="/reports"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "admin",
                ]}
              >
                <Reports />
              </ProtectedRoute>
            }
          />

        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;