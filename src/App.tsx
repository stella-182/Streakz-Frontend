import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import type { Role } from './types';
import type { ReactNode } from 'react';

import Login from './pages/Login';
import Menu from './pages/open/Menu';
import Promotions from './pages/open/Promotions';
import About from './pages/open/About';
import Contact from './pages/open/Contact';
import BranchesPage from './pages/open/Branches';
import BranchDetail from './pages/open/BranchDetail';
import Careers from './pages/open/Careers';
import LegalPage from './pages/open/LegalPages';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageBranches from './pages/admin/ManageBranches';
import HMDashboard from './pages/hm/HMDashboard';
import HMSales from './pages/hm/HMSales';
import HMPerformance from './pages/hm/HMPerformance';
import BMDashboard from './pages/bm/BMDashboard';
import BMOrders from './pages/bm/BMOrders';
import ChefOrders from './pages/chef/ChefOrders';
import ChefMenu from './pages/chef/ChefMenu';
import CashierOrders from './pages/cashier/CashierOrders';
import WaiterTables from './pages/waiter/WaiterTables';
import WaiterOrders from './pages/waiter/WaiterOrders';

interface PrivateRouteProps {
  children: ReactNode;
  roles: Role[];
}

const PrivateRoute = ({ children, roles }: PrivateRouteProps) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (!roles.includes(user.role)) return <Navigate to="/login" />;
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/" element={<Menu />} />
      <Route path="/promotions" element={<Promotions />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/branches" element={<BranchesPage />} />
      <Route path="/branches/:id" element={<BranchDetail />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/legal" element={<LegalPage page="legal" />} />
      <Route path="/terms" element={<LegalPage page="terms" />} />
      <Route path="/privacy" element={<LegalPage page="privacy" />} />
      <Route path="/quality-policy" element={<LegalPage page="quality-policy" />} />
      <Route path="/cookies" element={<LegalPage page="cookies" />} />
      <Route path="/login" element={<Login />} />

      {/* STAFF */}
      <Route path="/admin" element={<PrivateRoute roles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
      <Route path="/admin/users" element={<PrivateRoute roles={['ADMIN']}><ManageUsers /></PrivateRoute>} />
      <Route path="/admin/branches" element={<PrivateRoute roles={['ADMIN']}><ManageBranches /></PrivateRoute>} />

      <Route path="/hm" element={<PrivateRoute roles={['HQ_MANAGER']}><HMDashboard /></PrivateRoute>} />
      <Route path="/hm/sales" element={<PrivateRoute roles={['HQ_MANAGER']}><HMSales /></PrivateRoute>} />
      <Route path="/hm/performance" element={<PrivateRoute roles={['HQ_MANAGER']}><HMPerformance /></PrivateRoute>} />

      <Route path="/bm" element={<PrivateRoute roles={['BRANCH_MANAGER']}><BMDashboard /></PrivateRoute>} />
      <Route path="/bm/orders" element={<PrivateRoute roles={['BRANCH_MANAGER']}><BMOrders /></PrivateRoute>} />

      <Route path="/chef/orders" element={<PrivateRoute roles={['CHEF']}><ChefOrders /></PrivateRoute>} />
      <Route path="/chef/menu" element={<PrivateRoute roles={['CHEF']}><ChefMenu /></PrivateRoute>} />

      <Route path="/cashier" element={<PrivateRoute roles={['CASHIER']}><CashierOrders /></PrivateRoute>} />

      <Route path="/waiter/tables" element={<PrivateRoute roles={['WAITER']}><WaiterTables /></PrivateRoute>} />
      <Route path="/waiter/orders" element={<PrivateRoute roles={['WAITER']}><WaiterOrders /></PrivateRoute>} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
