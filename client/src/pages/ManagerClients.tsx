import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axios';
import Layout from '../components/Layout';
import styles from '../styles/RolePage.module.scss';
import classNames from 'classnames';

interface Client {
  id: number;
  name: string;
  status: string;
}

const ManagerClients: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axiosInstance.get('/manager/clients');
        setClients(response.data.clients);
        setLoading(false);
      } catch (err: unknown) {
        setError((err as { response?: { data?: { error?: string } } }).response?.data?.error || 'Ошибка загрузки данных');
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const getStatusBadge = (status: string) => {
    const classes = classNames(styles.statusBadge, {
      [styles.active]: status === 'active',
      [styles.pending]: status === 'pending'
    });
    const text = status === 'active' ? 'Активен' : 'В ожидании';
    return <span className={classes}>{text}</span>;
  };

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
        <h1 className={styles.pageTitle}>Управление клиентами</h1>

        <div className={styles.contentSection}>
          <h2>Список клиентов</h2>
          <div className={styles.tableContainer}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Имя клиента</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td>{client.id}</td>
                    <td>{client.name}</td>
                    <td>{getStatusBadge(client.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ManagerClients;
