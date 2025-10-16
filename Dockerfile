FROM node:20-alpine

WORKDIR /app

# Копируем package файлы
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --only=production

# Копируем исходный код
COPY src/ ./src/

# Открываем порт
EXPOSE 3000

# Запускаем приложение
CMD ["node", "src/server.js"]