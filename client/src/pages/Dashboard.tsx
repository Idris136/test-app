import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../redux/reducers';
import Layout from '../components/Layout';
import Button from '../components/Button';
import styles from '../styles/Dashboard.module.scss';

const Dashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  const getRoleName = (role: string) => {
    const roles: Record<string, string> = {
      company_admin: 'Администратор компании',
      manager: 'Менеджер по аренде',
      client: 'Клиент',
      support: 'Служба поддержки',
    };
    return roles[role] || role;
  };

  const getRoleDescription = (role: string) => {
    const descriptions: Record<string, string> = {
      company_admin:
        'У вас есть полный доступ к управлению объектами, пользователями и финансовыми операциями.',
      manager: 'Вы можете работать с клиентами, просматривать объекты и управлять заявками.',
      client: 'Вы можете просматривать информацию об аренде, платежах и документах.',
      support: 'Вы можете обрабатывать запросы и тикеты от клиентов.',
    };
    return descriptions[role] || '';
  };

  const getRoleLink = (role: string) => {
    const links: Record<string, { path: string; label: string }> = {
      company_admin: { path: '/admin/dashboard', label: 'Панель администратора' },
      manager: { path: '/manager/clients', label: 'Управление клиентами' },
      client: { path: '/client/rentals', label: 'Моя аренда' },
      support: { path: '/support/tickets', label: 'Тикеты' },
    };
    return links[role];
  };

  if (!user) return null;

  const roleLink = getRoleLink(user.role);

  return (
    <Layout>
      <div className={styles.dashboard}>
        <div className={styles.welcomeSection}>
          <h1 className={styles.welcomeTitle}>
            Добро пожаловать, {getRoleName(user.role)} {user.name}!
          </h1>
          <p className={styles.welcomeDescription}>{getRoleDescription(user.role)}</p>
        </div>

        <div className={styles.userDetails}>
          <h2>Информация о профиле</h2>
          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Имя:</span>
              <span className={styles.detailValue}>{user.name}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Email:</span>
              <span className={styles.detailValue}>{user.email}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Роль:</span>
              <span className={styles.detailValue}>{getRoleName(user.role)}</span>
            </div>
            {user.organization && (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Организация:</span>
                <span className={styles.detailValue}>{user.organization}</span>
              </div>
            )}
          </div>
        </div>

        {roleLink && (
          <div className={styles.actionSection}>
            <Button
              variant="wide"
              className={styles.actionButton}
              onClick={() => navigate(roleLink.path)}
            >
              {roleLink.label}
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
