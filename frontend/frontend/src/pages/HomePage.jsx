import React, { useEffect, useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';

export default function HomePage() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const recipesPerPage = 2;

  useEffect(() => {
    setLoading(true);
    const offset = (currentPage - 1) * recipesPerPage;
    axios.get(`/recipes/?limit=${recipesPerPage}&offset=${offset}`)
      .then(response => {
        setRecipes(response.data.items);
        setTotalCount(response.data.count);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка при загрузке рецептов:', error);
        setLoading(false);
      });
  }, [currentPage]);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(totalCount / recipesPerPage);

  if (loading && recipes.length === 0) return <div style={styles.center}>Загрузка рецептов...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Все рецепты</h1>
      
      <div style={styles.searchWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Поиск рецепта по названию..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} style={styles.clearButton}>✕</button>
        )}
      </div>

      {filteredRecipes.length === 0 ? (
        <p style={styles.emptyText}>
          {recipes.length === 0 
            ? "Рецептов пока нет. Будьте первым, кто добавит свой рецепт!" 
            : "Ничего не найдено по вашему запросу."}
        </p>
      ) : (
        <>
          <div style={styles.shelfContainer}>
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          {totalPages > 1 && (
            <div style={styles.paginationContainer}>
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                style={{ ...styles.pageButton, ...(currentPage === 1 ? styles.disabledButton : {}) }}
              >
                ← Назад
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{ 
                    ...styles.pageButton, 
                    ...(currentPage === page ? styles.activePageButton : {}) 
                  }}
                >
                  {page}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                style={{ ...styles.pageButton, ...(currentPage === totalPages ? styles.disabledButton : {}) }}
              >
                Вперед →
              </button>
            </div>
          )}
        </>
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
    margin: '0 0 24px 0', 
    fontSize: '28px',
    fontWeight: '800',
    color: '#1a1b1e',
    textAlign: 'left'
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    maxWidth: '400px',
    marginBottom: '35px'
  },
  searchIcon: {
    position: 'absolute',
    left: '14px',
    fontSize: '16px',
    color: '#adb5bd',
    pointerEvents: 'none'
  },
  searchInput: {
    width: '100%',
    padding: '12px 40px 12px 42px',
    borderRadius: '12px',
    border: '1px solid #ced4da',
    fontSize: '15px',
    backgroundColor: '#f8f9fa',
    outline: 'none',
    boxSizing: 'border-box'
  },
  clearButton: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    fontSize: '14px',
    color: '#adb5bd',
    cursor: 'pointer',
    padding: '4px'
  },
  shelfContainer: { 
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: '24px',
    width: '100%'
  },
  // СТИЛИ ДЛЯ ПАГИНАЦИИ
  paginationContainer: {
    display: 'flex',
    gap: '8px',
    marginTop: '40px',
    justifyContent: 'flex-start' // Строго влево
  },
  pageButton: {
    padding: '10px 16px',
    border: '1px solid #ced4da',
    borderRadius: '10px',
    backgroundColor: '#fff',
    color: '#495057',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  activePageButton: {
    backgroundColor: '#228be6',
    color: '#fff',
    borderColor: '#228be6'
  },
  disabledButton: {
    backgroundColor: '#f1f3f5',
    color: '#adb5bd',
    borderColor: '#e9ecef',
    cursor: 'not-allowed'
  },
  emptyText: {
    color: '#868e96',
    fontSize: '16px',
    margin: 0,
    textAlign: 'left'
  },
  center: { 
    padding: '40px',
    fontSize: '18px', 
    color: '#6c757d',
    fontWeight: '500',
    textAlign: 'left'
  }
};
