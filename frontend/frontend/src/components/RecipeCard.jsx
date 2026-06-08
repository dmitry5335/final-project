import React from 'react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }) {
  const getDifficultyLabel = (diff) => {
    const labels = { EASY: '🟢 Легко', MEDIUM: '🟡 Средне', HARD: '🔴 Сложно' };
    return labels[diff] || diff;
  };

  return (
    <div 
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 20px rgba(0, 0, 0, 0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.03), 0 1px 3px rgba(0, 0, 0, 0.05)';
      }}
    >
      {recipe.main_image ? (
        <img 
          src={
            recipe.main_image.includes('http') 
              ? recipe.main_image.replace('127.0.0.1:8000', 'localhost') 
              : `http://localhost${recipe.main_image}`
          } 
          alt={recipe.title}
          style={styles.image} 
          onError={(e) => {
            console.error("Крах загрузки картинки в теге img! Ссылка битая:", e.target.src);
          }}
        />
      ) : (
        <div style={styles.imagePlaceholder}>🍽️ Нет фото</div>
      )}
      
      {/* 2. Внутренний контейнер для текста */}
      <div style={styles.content}>
        <h3 style={styles.title} title={recipe.title}>{recipe.title}</h3>
        
        <div style={styles.info}>
          <span style={styles.infoItem}>⏱ {recipe.cooking_time_minutes} мин.</span>
          <span style={styles.infoItem}>{getDifficultyLabel(recipe.difficulty)}</span>
        </div>
        
        <Link to={`/recipe/${recipe.id}`} style={styles.link}>Посмотреть рецепт →</Link>
      </div>
    </div>
  );
}

const styles = {
  card: { 
    width: '260px', 
    height: '340px', 
    border: '1px solid #f1f3f5', 
    borderRadius: '16px', 
    backgroundColor: '#fff', 
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03), 0 1px 3px rgba(0, 0, 0, 0.05)', 
    display: 'flex', 
    flexDirection: 'column', 
    overflow: 'hidden', 
    transition: 'transform 0.2s ease, boxShadow 0.2s ease', 
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: 'border-box'
  },
  image: { 
    width: '100%', 
    height: '160px', 
    objectFit: 'cover',
    display: 'block'
  },
  imagePlaceholder: {
    width: '100%',
    height: '160px',
    backgroundColor: '#f8f9fa',
    color: '#adb5bd',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '500'
  },
  content: {
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    justifyContent: 'space-between', 
    boxSizing: 'border-box'
  },
  title: { 
    margin: '0 0 10px 0', 
    fontSize: '16px', 
    fontWeight: '700',
    color: '#1a1b1e',
    lineHeight: '1.4',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  info: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    fontSize: '13px', 
    color: '#495057', 
    backgroundColor: '#f8f9fa',
    padding: '8px 12px',
    borderRadius: '8px',
    border: '1px solid #f1f3f5',
    marginBottom: '14px'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    fontWeight: '500'
  },
  link: { 
    textDecoration: 'none', 
    color: '#228be6', 
    fontWeight: '700', 
    fontSize: '13px', 
    alignSelf: 'flex-start',
    transition: 'color 0.2s',
    marginTop: 'auto'
  }
};
