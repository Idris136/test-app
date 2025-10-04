import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import type { RootState } from '../redux/reducers';
import { logoutRequest } from '../redux/actions/auth.actions';
import styles from '../styles/Layout.module.scss';

interface LayoutProps {
  children: React.ReactNode;
}
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logoutRequest());
    navigate('/login');
  };

  const getRoleName = (role: string) => {
    const roles: Record<string, string> = {
      company_admin: 'Администратор',
      manager: 'Менеджер',
      client: 'Клиент',
      support: 'Поддержка',
    };
    return roles[role] || role;
  };

  const getNavigationLinks = () => {
    if (!user) return [];

    const links: Array<{ path: string; label: string }> = [
      { path: '/dashboard', label: 'Главная' },
    ];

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
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>CRM Система</h1>

          <nav className={styles.navigation}>
            {getNavigationLinks().map((link) => (
              <Link key={link.path} to={link.path} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.name}</span>
            <span className={styles.userRole}>{user && getRoleName(user.role)}</span>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Выход
            </button>
          </div>
        </div>
      </header>

      <main className={styles.mainContent}>{children}</main>

      <footer className={styles.footer}>
        <p>&copy; 2025 Система систем. Все права защищены.</p>
      </footer>
    </div>
  );
};

export default Layout;
