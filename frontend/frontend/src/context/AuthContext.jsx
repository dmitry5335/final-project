import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Настраиваем axios, чтобы он отправлял куки (сессии) вместе с запросами
axios.defaults.withCredentials = true;
axios.defaults.baseURL = '/api'; 

// Указываем имя куки, которую Django использует для CSRF
axios.defaults.xsrfCookieName = 'csrftoken';
// Указываем имя заголовка, который ожидает бэкенд Django
axios.defaults.xsrfHeaderName = 'X-CSRFToken';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Проверяем статус авторизации при перезагрузке страницы
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('isAuth') === 'true'
  );

  // ДОБАВИЛИ: Стейт для хранения имени вошедшего пользователя
  const [currentUsername, setCurrentUsername] = useState(
    () => localStorage.getItem('currentUsername') || ''
  );

  useEffect(() => {
    axios.get('/auth/csrf').catch(() => {});
  }, []);

  const login = async (username, password) => {
    try {
      await axios.post('/auth/login', { username, password });
      
      // Если запрос успешный — обновляем стейты и localStorage
      setIsAuthenticated(true);
      setCurrentUsername(username);
      
      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('currentUsername', username);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Ошибка входа' };
    }
  };

  const logout = async () => {
    try {
      await axios.post('/auth/logout');
    } catch (err) {
      console.error('Ошибка при выходе из системы', err);
    } finally {
      // В любом случае зачищаем данные на клиенте при выходе
      setIsAuthenticated(false);
      setCurrentUsername('');
      
      localStorage.removeItem('isAuth');
      localStorage.removeItem('currentUsername');
    }
  };

  return (
    // ДОБАВИЛИ: Прокидываем currentUsername в контекст, чтобы его видели другие страницы
    <AuthContext.Provider value={{ isAuthenticated, currentUsername, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
