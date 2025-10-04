import axiosInstance from './axios';
import type { LoginCredentials, AuthResponse, User } from '../types/auth.types';

// API методы для аутентификации
export const authApi = {
  // Вход в систему
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  // Выход из системы
  logout: async (): Promise<void> => {
    await axiosInstance.post('/auth/logout');
  },

  // Получение текущего пользователя
  getCurrentUser: async (): Promise<User> => {
    const response = await axiosInstance.get<User>('/auth/me');
    return response.data;
  },

  // Проверка валидности токена
  verifyToken: async (): Promise<{ valid: boolean; user: User }> => {
    const response = await axiosInstance.get<{ valid: boolean; user: User }>('/auth/verify');
    return response.data;
  },
};
