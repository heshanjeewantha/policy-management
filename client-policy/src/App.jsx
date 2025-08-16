import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Utils
import PrivateRoute from './utils/PrivateRoute';
import RoleBasedRoute from './utils/RoleBasedRoute';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';
import UserDetail from './components/admin/UserDetail';
import UserEdit from './pages/admin/UserEdit';
//import PolicyManagement from './pages/admin/PolicyManagement';
//import ActivityManagement from './pages/admin/ActivityManagement';
// import Reports from './pages/admin/Reports';

// Employee Pages
import EmployeeDashboard from './pages/employee/Dashboard';
// import EmployeePolicies from './pages/employee/Policies';
// import EmployeeActivities from './pages/employee/Activities';
// import Certificates from './pages/employee/Certificates';

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email/:token" element={<VerifyEmail />} />
        </Route>

        {/* Admin Routes */}
        <Route
          element={
            <RoleBasedRoute allowedRoles={['Admin']} />
          }
        >
          <Route element={<DashboardLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/users/:id" element={<UserDetail />} />
            <Route path="/admin/users/:id/edit" element={<UserEdit />} />
            {/* <Route path="/admin/policies" element={<PolicyManagement />} /> */}
            {/* <Route path="/admin/activities" element={<ActivityManagement />} /> */}
            {/* <Route path="/admin/reports" element={<Reports />} /> */}
          </Route>
        </Route>
             
        {/* Employee & Manager Routes */}
        <Route
          element={
            <RoleBasedRoute allowedRoles={['Employee', 'Manager']} />
          }
        >
          <Route element={<DashboardLayout />}>
            <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
            {/* <Route path="/employee/policies" element={<EmployeePolicies />} />
            <Route path="/employee/activities" element={<EmployeeActivities />} />
            <Route path="/employee/certificates" element={<Certificates />} /> */}
          </Route>
        </Route>

        {/* Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;