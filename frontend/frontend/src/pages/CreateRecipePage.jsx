import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function CreateRecipePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(''); 
  
  const [cookingTime, setCookingTime] = useState('');
  const [difficulty, setDifficulty] = useState('MEDIUM');
  const [calories, setCalories] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [imageFile, setImageFile] = useState(null);
  
  const [steps, setSteps] = useState([{ instruction: '' }]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/categories/')
      .then(response => {
        setCategories(response.data);
        if (response.data.length > 0) {
          setCategoryId(response.data[0].id.toString());
        }
      })
      .catch(error => {
        console.error('Ошибка при загрузке категорий:', error);
      });
  }, []);

  const handleStepChange = (index, value) => {
    const updatedSteps = [...steps];
    updatedSteps[index].instruction = value;
    setSteps(updatedSteps);
  };

  const addStepField = () => {
    setSteps([...steps, { instruction: '' }]);
  };

  const removeStepField = (index) => {
    if (steps.length > 1) {
      setSteps(steps.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!categoryId) {
      setError('Категории еще не загрузились или отсутствуют в базе данных');
      return;
    }

    const formattedSteps = steps
      .map((step, index) => ({
        step_number: index + 1,
        instruction: step.instruction.trim()
      }))
      .filter(step => step.instruction !== '');

    const payload = {
      category_id: parseInt(categoryId),
      title: title,
      cooking_time_minutes: parseInt(cookingTime),
      difficulty: difficulty,
      calories: calories ? parseInt(calories) : null,
      ingredients: ingredients,
      steps: formattedSteps
    };

    try {
      const response = await axios.post('/recipes/', payload);
      const createdRecipeId = response.data.id;
      if (imageFile && createdRecipeId) {
        const formData = new FormData();
        formData.append('image', imageFile);

        await axios.post(`/recipes/${createdRecipeId}/image`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
      }

      navigate('/'); 
    } catch (err) {
      setError(err.response?.data?.detail || 'Ошибка при сохранении рецепта');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>Создание нового рецепта</h2>
        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.formGroup}>
          <label>Название рецепта:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={styles.input} />
        </div>

        <div style={styles.row}>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label>Категория блюда:</label>
            <select 
              value={categoryId} 
              onChange={(e) => setCategoryId(e.target.value)} 
              required 
              style={styles.select}
            >
              {categories.length === 0 ? (
                <option value="">Загрузка...</option>
              ) : (
                categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))
              )}
            </select>
          </div>
          
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label>Время готовки (мин):</label>
            <input type="number" value={cookingTime} onChange={(e) => setCookingTime(e.target.value)} required style={styles.input} />
          </div>
        </div>

        <div style={styles.row}>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label>Сложность:</label>
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={styles.input}>
              <option value="EASY">Легко</option>
              <option value="MEDIUM">Средне</option>
              <option value="HARD">Сложно</option>
            </select>
          </div>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label>Калории (необязательно):</label>
            <input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} style={styles.input} />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label>Картинка блюда:</label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={(e) => setImageFile(e.target.files[0])} 
            style={styles.input} 
          />
        </div>

        <div style={styles.formGroup}>
          <label>Ингредиенты (каждый с новой строки):</label>
          <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows="5" style={styles.textarea} placeholder="Пример:&#10;Мука - 200г&#10;Молоко - 0.5л" />
        </div>

        <div style={styles.formGroup}>
          <label>Шаги приготовления:</label>
          {steps.map((step, index) => (
            <div key={index} style={styles.stepRow}>
              <span style={styles.stepNumber}>{index + 1}.</span>
              <textarea 
                value={step.instruction} 
                onChange={(e) => handleStepChange(index, e.target.value)} 
                placeholder={`Описание шага ${index + 1}: что нужно делать на этом этапе...`} 
                required={index === 0}
                rows="2" // Задает базовую высоту в две строки текста
                style={{ ...styles.textarea, flex: 1 }} // Переиспользуем стиль большой textarea, растягивая её
              />
              {steps.length > 1 && (
                <button type="button" onClick={() => removeStepField(index)} style={styles.btnDeleteStep}>❌</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addStepField} style={styles.btnAddStep}>＋ Добавить следующий шаг</button>
        </div>

        <button type="submit" style={styles.btnSubmit}>Опубликовать рецепт</button>
      </form>
    </div>
  );
}

const styles = {
  container: { 
    maxWidth: '680px', 
    margin: '40px auto', 
    padding: '0 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  },
  form: { 
    padding: '40px', 
    border: '1px solid #f1f3f5', 
    borderRadius: '16px', 
    backgroundColor: '#fff',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)'
  },
  heading: {
    margin: '0 0 30px 0',
    fontSize: '24px',
    fontWeight: '700',
    color: '#1a1b1e',
    textAlign: 'center'
  },
  formGroup: { 
    marginBottom: '24px', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '8px' 
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#495057',
    paddingLeft: '2px'
  },
  row: { 
    display: 'flex', 
    gap: '20px',
    flexWrap: 'wrap'
  },
  input: { 
    padding: '12px 16px', 
    borderRadius: '10px', 
    border: '1px solid #ced4da', 
    fontSize: '15px',
    color: '#212529',
    backgroundColor: '#f8f9fa',
    outline: 'none',
    boxSizing: 'border-box'
  },
  select: { 
    padding: '12px 16px', 
    borderRadius: '10px', 
    border: '1px solid #ced4da', 
    fontSize: '15px', 
    color: '#212529',
    backgroundColor: '#f8f9fa', 
    height: '46px',
    outline: 'none',
    cursor: 'pointer',
    boxSizing: 'border-box'
  },
  fileInputWrapper: {
    padding: '12px 16px',
    borderRadius: '10px',
    border: '2px dashed #dee2e6',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer'
  },
  fileInput: {
    fontSize: '14px',
    color: '#495057',
    cursor: 'pointer'
  },
  textarea: { 
    padding: '14px 16px', 
    borderRadius: '10px', 
    border: '1px solid #ced4da', 
    fontSize: '15px', 
    fontFamily: 'inherit', 
    resize: 'vertical',
    backgroundColor: '#f8f9fa',
    color: '#212529',
    outline: 'none',
    lineHeight: '1.5'
  },
  stepsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '8px'
  },
  stepRow: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '12px'
  },
  stepNumber: { 
    fontWeight: '700', 
    fontSize: '14px',
    minWidth: '26px',
    height: '26px',
    backgroundColor: '#e9ecef',
    color: '#495057',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  btnDeleteStep: { 
    background: '#fff0f6', 
    border: '1px solid #ffdeeb', 
    borderRadius: '10px',
    cursor: 'pointer', 
    padding: '0 12px',
    height: '45px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px'
  },
  btnAddStep: { 
    alignSelf: 'flex-start', 
    padding: '10px 16px', 
    backgroundColor: '#fff', 
    color: '#495057', 
    border: '1px solid #ced4da', 
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontSize: '14px', 
    fontWeight: '600',
    marginTop: '6px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
  },
  btnSubmit: { 
    width: '100%', 
    padding: '16px', 
    backgroundColor: '#2b8a3e', 
    color: '#fff', 
    border: 'none', 
    borderRadius: '12px', 
    fontSize: '16px', 
    cursor: 'pointer', 
    fontWeight: '700', 
    marginTop: '24px',
    boxShadow: '0 4px 12px rgba(43, 138, 62, 0.2)'
  },
  error: { 
    padding: '14px 16px', 
    backgroundColor: '#fff5f5', 
    color: '#c92a2a', 
    border: '1px solid #ffc9c9',
    borderRadius: '10px', 
    marginBottom: '24px',
    fontSize: '14px',
    fontWeight: '500'
  }
};
