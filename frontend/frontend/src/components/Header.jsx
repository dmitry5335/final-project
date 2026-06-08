import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={styles.header}>
      <Link to="/" style={styles.logo}>📖 Книга рецептов</Link>
      
      <nav style={styles.nav}>
        {/* Кнопки отображаются динамически в зависимости от статуса авторизации */}
        {isAuthenticated ? (
          <>
            <Link to="/my-recipes" style={styles.btnMyRecipes}>Мои рецепты</Link>
            <Link to="/create" style={styles.btnCreate}>＋ Добавить рецепт</Link>
            <button onClick={handleLogout} style={styles.btnLogout}>Выйти</button>
          </>
        ) : (
          <Link to="/login" style={styles.btnLogin}>Войти</Link>
        )}
      </nav>
    </header>
  );
}

const styles = {
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '16px 40px', 
    backgroundColor: '#fff', 
    borderBottom: '1px solid #f1f3f5',
    boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: 'border-box'
  },
  logo: { 
    fontSize: '20px', 
    fontWeight: '800', 
    textDecoration: 'none', 
    color: '#1a1b1e',
    letterSpacing: '-0.5px'
  },
  nav: { 
    display: 'flex', 
    gap: '14px', 
    alignItems: 'center' 
  },
  btnMyRecipes: { 
    padding: '10px 18px', 
    color: '#495057', 
    backgroundColor: '#fff',
    textDecoration: 'none', 
    borderRadius: '10px', 
    fontSize: '14px',
    fontWeight: '600',
    border: '1px solid #dee2e6',
    boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box'
  },
  btnCreate: { 
    padding: '10px 18px', 
    backgroundColor: '#2b8a3e', 
    color: '#fff', 
    textDecoration: 'none', 
    borderRadius: '10px', 
    fontSize: '14px', 
    fontWeight: '600',
    boxShadow: '0 2px 8px rgba(43, 138, 62, 0.15)',
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box'
  },
  btnLogout: { 
    padding: '10px 18px', 
    backgroundColor: '#fff', 
    color: '#fa5252', 
    border: '1px solid #ffe3e3', 
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontSize: '14px', 
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box'
  },
  btnLogin: { 
    padding: '10px 20px', 
    backgroundColor: '#228be6', 
    color: '#fff', 
    textDecoration: 'none', 
    borderRadius: '10px', 
    fontSize: '14px', 
    fontWeight: '600',
    boxShadow: '0 2px 8px rgba(34, 139, 230, 0.15)',
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box'
  }
};
