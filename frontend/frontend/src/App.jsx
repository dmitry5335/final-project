import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import LoginPage from './pages/LoginPage';
import CreateRecipePage from './pages/CreateRecipePage';
import MyRecipesPage from './pages/MyRecipesPage';
import EditRecipePage from './pages/EditRecipePage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipe/:id" element={<RecipeDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/create" element={<CreateRecipePage />} />
          <Route path="/my-recipes" element={<MyRecipesPage />} />
          <Route path="/recipe/:id/edit" element={<EditRecipePage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
