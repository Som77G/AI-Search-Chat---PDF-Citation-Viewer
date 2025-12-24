FROM node:20-alpine

WORKDIR /app

# Install deps first (better caching)
COPY package*.json package-lock.json* ./

RUN npm install

# Copy rest
COPY . .

EXPOSE 3000

# Needed for hot reload inside Docker
ENV CHOKIDAR_USEPOLLING=true

CMD ["npm", "run", "dev"]
