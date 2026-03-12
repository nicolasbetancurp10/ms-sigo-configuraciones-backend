# Utilizando node:20-alpine
FROM node@sha256:426f843809ae05f324883afceebaa2b9cab9cb697097dbb1a2a7a41c5701de72

# Crear el directorio de la aplicación con permisos para el usuario node
RUN mkdir -p /usr/src/app && chown -R node:node /usr/src/app

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Definir directorios de caché y global en /tmp para mejorar rendimiento y evitar problemas de permisos
ENV TMPDIR=/tmp
ENV YARN_CACHE_FOLDER=/tmp/yarn-cache
ENV YARN_GLOBAL_FOLDER=/tmp/yarn-global

# Copiar archivos necesarios para la instalación de dependencias con permisos correctos
COPY --chown=node:node package.json ./ yarn.lock ./
COPY .npmrc ./


# Configurar Yarn para utilizar los directorios de caché temporales y evitar advertencias
RUN yarn config set global-folder "$YARN_GLOBAL_FOLDER" \
  && yarn install --ignore-scripts --cache-folder "$YARN_CACHE_FOLDER"

# Copiar todo el resto del código fuente con permisos correctos
COPY --chown=node:node . .

# Compilar el proyecto TypeScript
RUN yarn build

# Cambiar al usuario 'node' para evitar ejecutar como root
USER node

# Comando de inicio de la aplicación
CMD ["yarn", "start"]
