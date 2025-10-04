import React, { useState, type FormEvent, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginRequest } from '../redux/actions/auth.actions';
import type { RootState } from '../redux/reducers';
import { useAppDispatch } from '../redux/store';
import Button from '../components/Button';
import styles from '../styles/LoginPage.module.scss';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, loading, error } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      return;
    }

    dispatch(loginRequest({ email, password }));
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <h1 className={styles.loginTitle}>Вход в систему</h1>

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Введите email"
              required
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите пароль"
              required
              disabled={loading}
            />
          </div>

          {error && <div className={styles.errorMessage}>{error}</div>}

          <Button type="submit" variant="wide" solidBorder className={styles.loginButton} disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </Button>
        </form>

        <div className={styles.testAccounts}>
          <h3>Тестовые аккаунты:</h3>
          <ul>
            <li>
              <strong>Администратор:</strong> admin@test.com / admin123
            </li>
            <li>
              <strong>Менеджер:</strong> manager@test.com / manager123
            </li>
            <li>
              <strong>Клиент:</strong> client@test.com / client123
            </li>
            <li>
              <strong>Поддержка:</strong> support@test.com / support123
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
