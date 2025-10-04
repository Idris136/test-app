const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = 'your-secret-key-change-in-production';

app.use(cors());
app.use(express.json());

// Моковая база данных пользователей
const users = [
  {
    id: 1,
    name: 'Иван Петров',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'company_admin',
    organization: 'ООО "Альфа"'
  },
  {
    id: 2,
    name: 'Мария Сидорова',
    email: 'manager@test.com',
    password: 'manager123',
    role: 'manager',
    organization: 'ООО "Альфа"'
  },
  {
    id: 3,
    name: 'Алексей Иванов',
    email: 'client@test.com',
    password: 'client123',
    role: 'client',
    organization: null
  },
  {
    id: 4,
    name: 'Ольга Смирнова',
    email: 'support@test.com',
    password: 'support123',
    role: 'support',
    organization: 'ООО "Альфа"'
  }
];

const generateToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role
  };
  
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
};

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Токен не предоставлен' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Недействительный токен' });
    }
    req.user = user;
    next();
  });
};

// Маршруты

// POST /api/auth/login - Вход в систему
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ 
      error: 'Email и пароль обязательны' 
    });
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ 
      error: 'Неверный email или пароль' 
    });
  }

  const token = generateToken(user);
  const { password: _, ...userWithoutPassword } = user;

  res.json({
    token,
    user: userWithoutPassword
  });
});

// POST /api/auth/logout - Выход из системы
app.post('/api/auth/logout', authenticateToken, (req, res) => {
  res.json({ message: 'Успешный выход из системы' });
});

// GET /api/auth/me - Получение текущего пользователя
app.get('/api/auth/me', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  
  if (!user) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

// GET /api/auth/verify - Проверка валидности токена
app.get('/api/auth/verify', authenticateToken, (req, res) => {
  res.json({ 
    valid: true, 
    user: req.user 
  });
});

// Защищённые маршруты для различных ролей

// GET /api/admin/dashboard - Данные для админа
app.get('/api/admin/dashboard', authenticateToken, (req, res) => {
  if (req.user.role !== 'company_admin') {
    return res.status(403).json({ error: 'Доступ запрещён' });
  }

  res.json({
    message: 'Данные панели администратора',
    stats: {
      totalUsers: users.length,
      totalObjects: 15,
      totalRevenue: 1500000
    }
  });
});

// GET /api/manager/clients - Данные для менеджера
app.get('/api/manager/clients', authenticateToken, (req, res) => {
  if (req.user.role !== 'manager' && req.user.role !== 'company_admin') {
    return res.status(403).json({ error: 'Доступ запрещён' });
  }

  res.json({
    message: 'Список клиентов',
    clients: [
      { id: 1, name: 'Клиент 1', status: 'active' },
      { id: 2, name: 'Клиент 2', status: 'pending' }
    ]
  });
});

// GET /api/client/rentals - Данные для клиента
app.get('/api/client/rentals', authenticateToken, (req, res) => {
  if (req.user.role !== 'client') {
    return res.status(403).json({ error: 'Доступ запрещён' });
  }

  res.json({
    message: 'Информация об аренде',
    rentals: [
      { 
        id: 1, 
        property: 'Офис №101', 
        startDate: '2025-01-01',
        monthlyPayment: 50000 
      }
    ]
  });
});

// GET /api/support/tickets - Данные для поддержки
app.get('/api/support/tickets', authenticateToken, (req, res) => {
  if (req.user.role !== 'support' && req.user.role !== 'company_admin') {
    return res.status(403).json({ error: 'Доступ запрещён' });
  }

  res.json({
    message: 'Список тикетов',
    tickets: [
      { id: 1, subject: 'Проблема с оплатой', status: 'open' },
      { id: 2, subject: 'Вопрос по договору', status: 'closed' }
    ]
  });
});

// Обработка ошибок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log(`API доступен по адресу: http://localhost:${PORT}`);
  console.log('\nДоступные тестовые пользователи:');
  users.forEach(user => {
    console.log(`  - ${user.email} (${user.role})`);
  });
});
