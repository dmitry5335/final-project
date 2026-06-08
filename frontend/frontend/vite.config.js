import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Перенаправляем запросы к API внутрь контейнера Django
      '/api': {
        target: 'http://web:8000', 
        changeOrigin: true,
        secure: false,
      },
      // ДОБАВИЛИ: Перенаправляем запросы к картинкам в тот же контейнер Django
      '/media': {
        target: 'http://web:8000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})