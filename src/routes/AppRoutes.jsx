import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layout wrapper
import Layout from '../components/layout/Layout';

// Public Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import AdminLogin from '../pages/admin/AdminLogin';
import NotFound from '../pages/NotFound';

// User Pages
import UserDashboard from '../pages/user/Dashboard';
import Deposit from '../pages/user/Deposit';
import Withdraw from '../pages/user/Withdraw';
import Transfer from '../pages/user/Transfer';
import Transactions from '../pages/user/Transactions';
import Expenses from '../pages/user/Expenses';
import Reports from '../pages/user/Reports';
import Profile from '../pages/user/Profile';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import UsersCrud from '../pages/admin/Users';
import Accounts from '../pages/admin/Accounts';
import AdminTransactions from '../pages/admin/Transactions';
import SuspiciousTransactions from '../pages/admin/SuspiciousTransactions';
import AuditLog from '../pages/admin/AuditLog';

/**
 * Guest Guard: Redirects authenticated users away from login/register pages
 */
const GuestRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (currentUser) {
    if (currentUser.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

/**
 * User Guard: Requires logged in user role
 */
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (currentUser.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return <Layout>{children}</Layout>;
};

/**
 * Admin Guard: Requires logged in admin role
 */
const AdminRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/admin-login" replace />;
  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public / Guest Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
      <Route path="/admin-login" element={<GuestRoute><AdminLogin /></GuestRoute>} />

      {/* User Dashboard & Features (Protected) */}
      <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
      <Route path="/deposit" element={<ProtectedRoute><Deposit /></ProtectedRoute>} />
      <Route path="/withdraw" element={<ProtectedRoute><Withdraw /></ProtectedRoute>} />
      <Route path="/transfer" element={<ProtectedRoute><Transfer /></ProtectedRoute>} />
      <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
      <Route path="/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* Admin Dashboard & Management (Protected) */}
      <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/users" element={<AdminRoute><UsersCrud /></AdminRoute>} />
      <Route path="/admin/accounts" element={<AdminRoute><Accounts /></AdminRoute>} />
      <Route path="/admin/transactions" element={<AdminRoute><AdminTransactions /></AdminRoute>} />
      <Route path="/admin/suspicious" element={<AdminRoute><SuspiciousTransactions /></AdminRoute>} />
      <Route path="/admin/audit" element={<AdminRoute><AuditLog /></AdminRoute>} />

      {/* Fallback 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
