import React, { useState, type FormEvent, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginRequest } from '../redux/actions/auth.actions';
import type { RootState } from '../redux/reducers';
import { useAppDispatch } from '../redux/store';
import '../styles/LoginPage.css';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, loading, error } = useSelector((state: RootState) => state.auth);

  // Редирект на главную если уже авторизован
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Валидация
    if (!email || !password) {
      return;
    }

    dispatch(loginRequest({ email, password }));
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="login-title">Вход в систему</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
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

          <div className="form-group">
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

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>

        <div className="test-accounts">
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
