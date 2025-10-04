import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axios';
import Layout from '../components/Layout';
import styles from '../styles/RolePage.module.scss';

interface AdminStats {
  totalUsers: number;
  totalObjects: number;
  totalRevenue: number;
}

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
        <div className={styles.loading}>Загрузка...</div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className={styles.error}>{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.rolePage}>
        <h1 className={styles.pageTitle}>Панель администратора</h1>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>👥</div>
            <div className={styles.statValue}>{stats?.totalUsers}</div>
            <div className={styles.statLabel}>Всего пользователей</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>🏢</div>
            <div className={styles.statValue}>{stats?.totalObjects}</div>
            <div className={styles.statLabel}>Объектов недвижимости</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>💰</div>
            <div className={styles.statValue}>
              {stats?.totalRevenue.toLocaleString('ru-RU')} ₽
            </div>
            <div className={styles.statLabel}>Общий доход</div>
          </div>
        </div>

        <div className={styles.contentSection}>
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
