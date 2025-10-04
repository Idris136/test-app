import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../redux/reducers';
import Layout from '../components/Layout';
import '../styles/Dashboard.css';

// Общая страница приветствия для всех ролей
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
      <div className="dashboard">
        <div className="welcome-section">
          <h1 className="welcome-title">
            Добро пожаловать, {getRoleName(user.role)} {user.name}!
          </h1>
          <p className="welcome-description">{getRoleDescription(user.role)}</p>
        </div>

        <div className="user-details">
          <h2>Информация о профиле</h2>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Имя:</span>
              <span className="detail-value">{user.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{user.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Роль:</span>
              <span className="detail-value">{getRoleName(user.role)}</span>
            </div>
            {user.organization && (
              <div className="detail-item">
                <span className="detail-label">Организация:</span>
                <span className="detail-value">{user.organization}</span>
              </div>
            )}
          </div>
        </div>

        {roleLink && (
          <div className="action-section">
            <button
              className="action-button"
              onClick={() => navigate(roleLink.path)}
            >
              {roleLink.label}
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
