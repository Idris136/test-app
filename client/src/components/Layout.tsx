import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import type { RootState } from '../redux/reducers';
import { logoutRequest } from '../redux/actions/auth.actions';
import '../styles/Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

// Основной Layout с навигацией
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logoutRequest());
    navigate('/login');
  };

  // Получаем название роли для отображения
  const getRoleName = (role: string) => {
    const roles: Record<string, string> = {
      company_admin: 'Администратор',
      manager: 'Менеджер',
      client: 'Клиент',
      support: 'Поддержка',
    };
    return roles[role] || role;
  };

  // Навигация в зависимости от роли
  const getNavigationLinks = () => {
    if (!user) return [];

    const links: Array<{ path: string; label: string }> = [
      { path: '/dashboard', label: 'Главная' },
    ];

    // Роль-специфичные ссылки
    switch (user.role) {
      case 'company_admin':
        links.push({ path: '/admin/dashboard', label: 'Панель администратора' });
        break;
      case 'manager':
        links.push({ path: '/manager/clients', label: 'Клиенты' });
        break;
      case 'client':
        links.push({ path: '/client/rentals', label: 'Моя аренда' });
        break;
      case 'support':
        links.push({ path: '/support/tickets', label: 'Тикеты' });
        break;
    }

    return links;
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">CRM Система</h1>

          <nav className="navigation">
            {getNavigationLinks().map((link) => (
              <Link key={link.path} to={link.path} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{user && getRoleName(user.role)}</span>
            <button onClick={handleLogout} className="logout-button">
              Выход
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <p>&copy; 2025 CRM Система. Все права защищены.</p>
      </footer>
    </div>
  );
};

export default Layout;
