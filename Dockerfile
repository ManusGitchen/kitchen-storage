# Step 1: Build stage
FROM node:22-alpine AS build-stage

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source files
COPY . .

# Build Nuxt for production
RUN npm run build

# Step 2: Production stage
FROM node:22-alpine AS production-stage

WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm install --only=production

# Copy build and other necessary files
COPY --from=build-stage /app/.output ./.output

# Expose port
EXPOSE 3000

# Start the app
CMD ["node", ".output/server/index.mjs"]
