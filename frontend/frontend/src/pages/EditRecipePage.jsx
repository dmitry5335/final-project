import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function EditRecipePage() {
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);

  // 1. Загружаем категории и текущие данные рецепта
  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesRes = await axios.get('/categories/');
        setCategories(categoriesRes.data);

        const recipeRes = await axios.get(`/recipes/${id}`);
        const r = recipeRes.data;
        
        setTitle(r.title);
        setCategoryId(r.category?.id?.toString() || categoriesRes.data[0]?.id?.toString() || '');
        setCookingTime(r.cooking_time_minutes.toString());
        setDifficulty(r.difficulty);
        setCalories(r.calories ? r.calories.toString() : '');
        setIngredients(r.ingredients || '');
        
        if (r.steps && r.steps.length > 0) {
          setSteps(r.steps.map(s => ({ instruction: s.instruction })));
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Ошибка при подготовке данных:', err);
        setError('Не удалось загрузить данные рецепта');
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleStepChange = (index, value) => {
    const updatedSteps = [...steps];
    updatedSteps[index].instruction = value;
    setSteps(updatedSteps);
  };

  const addStepField = () => setSteps([...steps, { instruction: '' }]);
  const removeStepField = (index) => {
    if (steps.length > 1) setSteps(steps.filter((_, i) => i !== index));
  };

  // 2. Отправка обновленных данных через PUT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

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
      // Вызываем PUT вместо POST
      await axios.put(`/recipes/${id}`, payload);
      
      // Если пользователь выбрал НОВУЮ картинку — досылаем её
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        await axios.post(`/recipes/${id}/image`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      navigate(`/recipe/${id}`); // Возвращаемся на страницу рецепта
    } catch (err) {
      setError(err.response?.data?.detail || 'Ошибка при сохранении рецепта');
    }
  };

  if (loading) return <div style={styles.center}>Загрузка данных для редактирования...</div>;

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.heading}>✏️ Редактирование рецепта</h2>
        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.formGroup}>
          <label style={styles.label}>Название рецепта:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={styles.input} />
        </div>

        <div style={styles.row}>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label style={styles.label}>Категория блюда:</label>
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required style={styles.select}>
              {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
            </select>
          </div>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label style={styles.label}>Время готовки (мин):</label>
            <input type="number" value={cookingTime} onChange={(e) => setCookingTime(e.target.value)} required style={styles.input} />
          </div>
        </div>

        <div style={styles.row}>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label style={styles.label}>Сложность:</label>
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={styles.select}>
              <option value="EASY">Легко</option>
              <option value="MEDIUM">Средне</option>
              <option value="HARD">Сложно</option>
            </select>
          </div>
          <div style={{ ...styles.formGroup, flex: 1 }}>
            <label style={styles.label}>Калории (необязательно):</label>
            <input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} style={styles.input} />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Заменить картинку блюда (необязательно):</label>
          <div style={styles.fileInputWrapper}>
            <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} style={styles.fileInput} />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Ингредиенты:</label>
          <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows="5" style={styles.textarea} />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Шаги приготовления:</label>
          <div style={styles.stepsContainer}>
            {steps.map((step, index) => (
              <div key={index} style={styles.stepRow}>
                <span style={styles.stepNumber}>{index + 1}</span>
                <textarea 
                  value={step.instruction} 
                  onChange={(e) => handleStepChange(index, e.target.value)} 
                  placeholder={`Опишите шаг ${index + 1}`} 
                  required={index === 0}
                  rows="2"
                  style={{ ...styles.textarea, flex: 1 }} 
                />
                {steps.length > 1 && (
                  <button type="button" onClick={() => removeStepField(index)} style={styles.btnDeleteStep}>🗑️</button>
                )}
              </div>
            ))}
          </div>
          <button type="button" onClick={addStepField} style={styles.btnAddStep}>＋ Добавить следующий шаг</button>
        </div>

        <button type="submit" style={styles.btnSubmit}>Сохранить изменения</button>
      </form>
    </div>
  );
}

// Копируем красивые стили из формы создания
const styles = {
  container: { maxWidth: '680px', margin: '40px auto', padding: '0 20px', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' },
  form: { padding: '40px', border: '1px solid #f1f3f5', borderRadius: '16px', backgroundColor: '#fff', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)' },
  heading: { margin: '0 0 30px 0', fontSize: '24px', fontWeight: '700', color: '#1a1b1e', textAlign: 'center' },
  formGroup: { marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '14px', fontWeight: '600', color: '#495057' },
  row: { display: 'flex', gap: '20px', flexWrap: 'wrap' },
  input: { padding: '12px 16px', borderRadius: '10px', border: '1px solid #ced4da', fontSize: '15px', backgroundColor: '#f8f9fa', outline: 'none', boxSizing: 'border-box' },
  select: { padding: '12px 16px', borderRadius: '10px', border: '1px solid #ced4da', fontSize: '15px', backgroundColor: '#f8f9fa', height: '46px', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' },
  fileInputWrapper: { padding: '12px 16px', borderRadius: '10px', border: '2px dashed #dee2e6', backgroundColor: '#f8f9fa', display: 'flex', alignItems: 'center' },
  fileInput: { fontSize: '14px', color: '#495057' },
  textarea: { padding: '14px 16px', borderRadius: '10px', border: '1px solid #ced4da', fontSize: '15px', fontFamily: 'inherit', resize: 'vertical', backgroundColor: '#f8f9fa', color: '#212529', outline: 'none', lineHeight: '1.5' },
  stepsContainer: { display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '12px' },
  stepRow: { display: 'flex', alignItems: 'flex-start', gap: '14px' },
  stepNumber: { fontWeight: '700', fontSize: '14px', minWidth: '28px', height: '28px', backgroundColor: '#e9ecef', color: '#495057', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '10px' },
  btnDeleteStep: { background: '#fff5f5', border: '1px solid #ffe3e3', borderRadius: '10px', cursor: 'pointer', padding: '0 14px', height: '46px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', marginTop: '2px' },
  btnAddStep: { alignSelf: 'flex-start', padding: '10px 18px', backgroundColor: '#fff', color: '#495057', border: '1px solid #ced4da', borderRadius: '10px', cursor: 'pointer', fontSize: '14px', fontWeight: '600', marginTop: '10px' },
  btnSubmit: { width: '100%', padding: '16px', backgroundColor: '#228be6', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '16px', cursor: 'pointer', fontWeight: '700', marginTop: '24px', boxShadow: '0 4px 12px rgba(34, 139, 230, 0.2)' },
  error: { padding: '14px 16px', backgroundColor: '#fff5f5', color: '#c92a2a', border: '1px solid #ffc9c9', borderRadius: '10px', marginBottom: '24px', fontSize: '14px' },
center: { padding: '40px', fontSize: '18px', color: '#495057', textAlign: 'left' }};