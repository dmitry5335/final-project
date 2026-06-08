import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // Твои стили, если есть

// Здесь должен быть чистый рендеринг компонента App без вложенных роутеров!
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);