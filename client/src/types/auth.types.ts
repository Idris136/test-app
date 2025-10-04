// Типы для пользователя
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'company_admin' | 'manager' | 'client' | 'support';
  organization: string | null;
}

// Типы для аутентификации
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
