FROM node:24-alpine As build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /user/share/nignx/html
EXPOSE 80