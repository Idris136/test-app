import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axios';
import Layout from '../components/Layout';
import '../styles/RolePage.css';

interface AdminStats {
  totalUsers: number;
  totalObjects: number;
  totalRevenue: number;
}

// Панель администратора компании
const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axiosInstance.get('/admin/dashboard');
        setStats(response.data.stats);
        setLoading(false);
      } catch (err: unknown) {
        setError((err as { response?: { data?: { error?: string } } }).response?.data?.error || 'Ошибка загрузки данных');
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="loading">Загрузка...</div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="error">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="role-page">
        <h1 className="page-title">Панель администратора</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{stats?.totalUsers}</div>
            <div className="stat-label">Всего пользователей</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-value">{stats?.totalObjects}</div>
            <div className="stat-label">Объектов недвижимости</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-value">
              {stats?.totalRevenue.toLocaleString('ru-RU')} ₽
            </div>
            <div className="stat-label">Общий доход</div>
          </div>
        </div>

        <div className="content-section">
          <h2>Управление системой</h2>
          <p>
            Как администратор, у вас есть полный доступ ко всем функциям системы:
            управление пользователями, объектами недвижимости и финансовыми
            операциями.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
