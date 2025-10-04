import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/reducers';

interface RoleBasedRouteProps {
  children: React.ReactNode;
  allowedRoles: Array<'company_admin' | 'manager' | 'client' | 'support'>;
}

// Компонент для маршрутов с проверкой ролей
const RoleBasedRoute: React.FC<RoleBasedRouteProps> = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);

  // Если не авторизован - редирект на логин
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Если роль не подходит - редирект на дашборд
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default RoleBasedRoute;
