import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManagerClients from './pages/ManagerClients';
import ClientRentals from './pages/ClientRentals';
import SupportTickets from './pages/SupportTickets';
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Публичные маршруты */}
        <Route path="/login" element={<LoginPage />} />

        {/* Защищённые маршруты */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Маршруты для администратора */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['company_admin']}>
                <AdminDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Маршруты для менеджера */}
        <Route
          path="/manager/clients"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['manager', 'company_admin']}>
                <ManagerClients />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Маршруты для клиента */}
        <Route
          path="/client/rentals"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['client']}>
                <ClientRentals />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Маршруты для поддержки */}
        <Route
          path="/support/tickets"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['support', 'company_admin']}>
                <SupportTickets />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Редирект на дашборд по умолчанию */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* 404 - редирект на дашборд */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
