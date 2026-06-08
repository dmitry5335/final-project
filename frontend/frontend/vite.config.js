import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Слушаем на всех интерфейсах (нужно внутри Docker)
    host: true,
    // Разрешаем заходить по любому домену/IP (иначе Vite выдаёт "Blocked request" на сервере)
    allowedHosts: true,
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