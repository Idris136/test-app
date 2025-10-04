import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axios';
import Layout from '../components/Layout';
import '../styles/RolePage.css';

interface Ticket {
  id: number;
  subject: string;
  status: string;
}

// Страница поддержки - список тикетов
const SupportTickets: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await axiosInstance.get('/support/tickets');
        setTickets(response.data.tickets);
        setLoading(false);
      } catch (err: unknown) {
        setError((err as { response?: { data?: { error?: string } } }).response?.data?.error || 'Ошибка загрузки данных');
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const getStatusBadge = (status: string) => {
    const classes = status === 'open' ? 'status-badge open' : 'status-badge closed';
    const text = status === 'open' ? 'Открыт' : 'Закрыт';
    return <span className={classes}>{text}</span>;
  };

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
        <h1 className="page-title">Тикеты поддержки</h1>

        <div className="content-section">
          <h2>Список тикетов</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Тема</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>{ticket.id}</td>
                    <td>{ticket.subject}</td>
                    <td>{getStatusBadge(ticket.status)}</td>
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

export default SupportTickets;
