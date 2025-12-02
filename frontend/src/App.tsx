import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import AnalyticsPage from "./pages/AnalyticsPage";
import ReportsPage from "./pages/ReportsPage";
import { AuthProvider } from "./auth/AuthProvider";
import './App.css';
import LoginPage from "./pages/LoginPage";
import SingleLocationPage from "./pages/SingleLocationPage";


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          <Route path="/dashboard" element={
            <RoleProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </RoleProtectedRoute>
          } />

          <Route path="/dashboard/analytics" element={<AnalyticsPage />} />
          <Route path="/dashboard/report" element={<ReportsPage />} />
          <Route path="/location/:locationName" element={<SingleLocationPage />} />

          <Route path="/manager" element={
            <RoleProtectedRoute allowedRoles={["Manager"]}>
              <ManagerDashboard />
            </RoleProtectedRoute>
          } />

          <Route path="*" element={<div>404</div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
