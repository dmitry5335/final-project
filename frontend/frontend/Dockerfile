FROM node:20-slim

WORKDIR /app

# Копируем файлы зависимостей и устанавливаем их
COPY package*.json /app/
RUN npm install

# Копируем весь код фронтенда
COPY . /app/

# Открываем порт, на котором работает Vite
EXPOSE 5173

# Запускаем React в режиме разработки с флагом --host, 
# чтобы контейнер отвечал на запросы снаружи
CMD ["npm", "run", "dev", "--", "--host"]
