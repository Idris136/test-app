import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import type { RootState } from '../redux/reducers';
import { verifyTokenRequest } from '../redux/actions/auth.actions';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

// Компонент для защиты маршрутов - требует аутентификации
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, token, loading } = useSelector((state: RootState) => state.auth);

  // Проверка токена при монтировании компонента
  useEffect(() => {
    if (token && !isAuthenticated) {
      dispatch(verifyTokenRequest());
    }
  }, [dispatch, token, isAuthenticated]);

  // Показываем загрузку во время проверки токена
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        Загрузка...
      </div>
    );
  }

  // Редирект на страницу входа если не авторизован
  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
