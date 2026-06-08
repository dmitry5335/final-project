import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; // Импортируем контекст

export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Достаем имя активного пользователя из контекста авторизации
  const { currentUsername } = useContext(AuthContext);

  const getDifficultyLabel = (diff) => {
    const labels = { EASY: '🟢 Легко', MEDIUM: '🟡 Средне', HARD: '🔴 Сложно' };
    return labels[diff] || diff;
  };

  useEffect(() => {
    axios.get(`/recipes/${id}`)
      .then(response => {
        setRecipe(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка при загрузке деталей рецепта:', error);
        setLoading(false);
      });
  }, [id]);

  // Функция удаления рецепта
  const handleDelete = async () => {
    if (window.confirm('Вы уверены, что хотите удалить этот рецепт? Это действие нельзя отменить.')) {
      try {
        await axios.delete(`/recipes/${id}`);
        navigate('/'); // После удаления уходим на главную
      } catch (error) {
        alert('Не удалось удалить рецепт: ' + (error.response?.data?.detail || 'Ошибка бэкенда'));
      }
    }
  };

  if (loading) return <div style={styles.center}>🔄 Загрузка деталей рецепта...</div>;
  if (!recipe) return <div style={styles.center}>❌ Рецепт не найден</div>;

  // Проверяем: совпадает ли автор рецепта с активным пользователем в системе
  const isAuthor = recipe.author.username === currentUsername;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>← Назад к рецептам</Link>
      
      <div style={styles.card}>
        {recipe.main_image && (
          <div style={styles.imageContainer}>
            <img 
              src={`http://127.0.0.1:8000${recipe.main_image}`} 
              alt={recipe.title} 
              style={styles.mainImage} 
            />
          </div>
        )}

        <div style={styles.content}>
          {/* Блок заголовка и кнопок управления */}
          <div style={styles.headerBlock}>
            <h1 style={styles.title}>{recipe.title}</h1>
            
            {/* Если это автор — аккуратно показываем кнопки действий */}
            {isAuthor && (
              <div style={styles.actionButtons}>
                <button 
                  onClick={() => navigate(`/recipe/${id}/edit`)} 
                  style={styles.btnEdit}
                >
                  ✏️ Редактировать
                </button>
                <button 
                  onClick={handleDelete} 
                  style={styles.btnDelete}
                >
                  🗑️ Удалить
                </button>
              </div>
            )}
          </div>

          <p style={styles.author}>Автор рецепта: <span style={styles.authorName}>{recipe.author.username}</span></p>

          <div style={styles.metaGrid}>
            <div style={styles.metaItem}>⏱ Время: <b>{recipe.cooking_time_minutes} мин.</b></div>
            <div style={styles.metaItem}>📊 Сложность: <b>{getDifficultyLabel(recipe.difficulty)}</b></div>
            {recipe.calories && (
              <div style={styles.metaItem}>🔥 Калории: <b>{recipe.calories} ккал</b></div>
            )}
          </div>

          <div style={styles.layout}>
            <div style={styles.sectionIngredients}>
              <h2 style={styles.sectionTitle}>📋 Ингредиенты</h2>
              <div style={styles.ingredientsBox}>
                <p style={styles.ingredientsText}>{recipe.ingredients || 'Не указаны'}</p>
              </div>
            </div>

            <div style={styles.sectionSteps}>
              <h2 style={styles.sectionTitle}>👨‍🍳 Шаги приготовления</h2>
              {recipe.steps.length === 0 ? (
                <p style={styles.emptyText}>Шаги приготовления пока не описаны.</p>
              ) : (
                <div style={styles.stepsList}>
                  {recipe.steps.map((step, index) => (
                    <div key={step.id || index} style={styles.stepCard}>
                      <span style={styles.stepNumber}>{step.step_number}</span>
                      <p style={styles.stepText}>{step.instruction}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { 
    maxWidth: '900px', 
    margin: '30px auto', 
    padding: '0 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  },
  backLink: { 
    textDecoration: 'none', 
    color: '#495057', 
    display: 'inline-block', 
    marginBottom: '20px',
    fontSize: '15px',
    fontWeight: '500'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    border: '1px solid #f1f3f5',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)',
    overflow: 'hidden'
  },
  imageContainer: {
    width: '100%',
    height: '380px',
    backgroundColor: '#f8f9fa',
    position: 'relative'
  },
  mainImage: { 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover', 
    display: 'block'
  },
  content: {
    padding: '40px'
  },
  // Контейнер флекса для заголовка и кнопок
  headerBlock: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px',
    marginBottom: '5px',
    flexWrap: 'wrap'
  },
  title: { 
    margin: 0, 
    fontSize: '32px', 
    fontWeight: '800',
    color: '#1a1b1e',
    lineHeight: '1.2',
    flex: 1
  },
  actionButtons: {
    display: 'flex',
    gap: '10px'
  },
  btnEdit: {
    padding: '8px 14px',
    backgroundColor: '#f1f3f5',
    color: '#495057',
    border: '1px solid #ced4da',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s'
  },
  btnDelete: {
    padding: '8px 14px',
    backgroundColor: '#fff5f5',
    color: '#e03131',
    border: '1px solid #ffc9c9',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s'
  },
  author: { 
    color: '#6c757d', 
    fontSize: '14px', 
    margin: '0 0 25px 0' 
  },
  authorName: {
    color: '#212529',
    fontWeight: '600'
  },
  metaGrid: { 
    display: 'flex', 
    gap: '15px', 
    flexWrap: 'wrap',
    padding: '16px 20px', 
    backgroundColor: '#f8f9fa', 
    borderRadius: '12px', 
    marginBottom: '35px',
    border: '1px solid #e9ecef'
  },
  metaItem: {
    fontSize: '15px',
    color: '#495057',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  },
  layout: {
    display: 'flex',
    gap: '40px',
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#212529',
    margin: '0 0 18px 0',
    borderBottom: '2px solid #f1f3f5',
    paddingBottom: '8px'
  },
  sectionIngredients: {
    flex: '1 1 35%'
  },
  ingredientsBox: {
    backgroundColor: '#fffdf5',
    border: '1px solid #fff3cd',
    borderRadius: '12px',
    padding: '20px'
  },
  ingredientsText: { 
    whiteSpace: 'pre-line', 
    lineHeight: '1.7', 
    color: '#333', 
    margin: 0,
    fontSize: '15px'
  },
  sectionSteps: {
    flex: '1 1 65%'
  },
  stepsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  stepCard: {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    border: '1px solid #e9ecef'
  },
  stepNumber: {
    fontWeight: '700',
    fontSize: '14px',
    minWidth: '28px',
    height: '28px',
    backgroundColor: '#2b8a3e',
    color: '#fff',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  stepText: {
    margin: 0,
    lineHeight: '1.6',
    color: '#343a40',
    fontSize: '15px',
    paddingTop: '2px'
  },
  emptyText: {
    color: '#868e96',
    fontSize: '15px'
  },
  center: { 
    textAlign: 'center', 
    marginTop: '100px', 
    fontSize: '18px',
    color: '#495057',
    fontWeight: '500'
  }
};
