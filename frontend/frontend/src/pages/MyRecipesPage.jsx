import React, { useEffect, useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';

export default function MyRecipesPage() {
  const [myRecipes, setMyRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/recipes/my')
      .then(response => {
        setMyRecipes(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка при загрузке личных рецептов:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={styles.center}>Загрузка ваших рецептов...</div>;

  return (
    <div style={styles.container}>
      {/* Заголовок выровнен строго влево */}
      <h1 style={styles.heading}>Мои публикации</h1>
      
      {myRecipes.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={styles.emptyText}>Вы еще не добавили ни одного рецепта.</p>
        </div>
      ) : (
        /* Контейнер-полка: точно такой же флекс-ряд с переносом, как на главной */
        <div style={styles.shelfContainer}>
          {myRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { 
    padding: '40px',
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  heading: { 
    margin: '0 0 35px 0', // Сделали аккуратный отступ снизу вместо поиска
    fontSize: '28px',
    fontWeight: '800',
    color: '#1a1b1e',
    textAlign: 'left'
  },
  // Полная копия горизонтальной полки с HomePage
  shelfContainer: { 
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: '24px',
    width: '100%'
  },
  emptyBox: {
    padding: '30px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    border: '1px solid #f1f3f5',
    maxWidth: '400px', 
    textAlign: 'left'
  },
  emptyText: {
    color: '#868e96',
    fontSize: '15px',
    margin: 0
  },
  center: { 
    padding: '40px',
    fontSize: '18px', 
    color: '#6c757d',
    fontWeight: '500',
    textAlign: 'left'
  }
};
