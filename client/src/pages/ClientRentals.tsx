import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axios';
import Layout from '../components/Layout';
import styles from '../styles/RolePage.module.scss';

interface Rental {
  id: number;
  property: string;
  startDate: string;
  monthlyPayment: number;
}

const ClientRentals: React.FC = () => {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const response = await axiosInstance.get('/client/rentals');
        setRentals(response.data.rentals);
        setLoading(false);
      } catch (err: unknown) {
        setError((err as { response?: { data?: { error?: string } } }).response?.data?.error || 'Ошибка загрузки данных');
        setLoading(false);
      }
    };

    fetchRentals();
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
        <h1 className={styles.pageTitle}>Моя аренда</h1>

        <div className={styles.contentSection}>
          <h2>Информация об аренде</h2>
          <div className={styles.tableContainer}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Объект</th>
                  <th>Дата начала</th>
                  <th>Ежемесячный платёж</th>
                </tr>
              </thead>
              <tbody>
                {rentals.map((rental) => (
                  <tr key={rental.id}>
                    <td>{rental.id}</td>
                    <td>{rental.property}</td>
                    <td>{new Date(rental.startDate).toLocaleDateString('ru-RU')}</td>
                    <td>{rental.monthlyPayment.toLocaleString('ru-RU')} ₽</td>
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

export default ClientRentals;
