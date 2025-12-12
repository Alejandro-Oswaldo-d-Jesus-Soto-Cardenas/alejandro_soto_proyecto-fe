# Imagen base Node.js Alpine
FROM node:22-alpine

# Directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json y hacer install
COPY package.json package-lock.json ./
RUN npm install

# Copiar el resto del proyecto
COPY . .

# Exponer el puerto de Angular
EXPOSE 4200

# Comando para iniciar Angular
CMD node replace_environment_variables.js && npm start

# docker build -t gianmarcocastillof/front-end:1.0 .
# docker run -d -p 4200:4200 --name front-end gianmarcocastillof/front-end:1.0