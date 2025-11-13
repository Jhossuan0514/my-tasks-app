# 🚀 Guía para Desplegar en GitHub Pages

Esta guía te ayudará a subir tu aplicación React a GitHub Pages paso a paso.

## 📋 Requisitos Previos

1. Tener una cuenta en GitHub
2. Tener Git instalado en tu computadora
3. Tener Node.js y npm instalados

## 🔧 Pasos para Desplegar

### Paso 1: Crear un Repositorio en GitHub

1. Ve a [GitHub](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** en la esquina superior derecha
3. Selecciona **"New repository"**
4. Nombra tu repositorio: `my-tasks-app` (o el nombre que prefieras)
5. **NO** marques "Initialize this repository with a README"
6. Haz clic en **"Create repository"**

### Paso 2: Inicializar Git en tu Proyecto Local

Abre tu terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar Git (si no está inicializado)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: My Tasks App"
```

### Paso 3: Conectar con GitHub

```bash
# Reemplaza TU_USUARIO con tu nombre de usuario de GitHub
# Reemplaza my-tasks-app con el nombre de tu repositorio si es diferente
git remote add origin https://github.com/TU_USUARIO/my-tasks-app.git

# Cambiar a la rama main (si estás en otra rama)
git branch -M main

# Subir el código
git push -u origin main
```

### Paso 4: Actualizar el package.json

**IMPORTANTE**: Antes de continuar, edita el archivo `package.json` y reemplaza `TU_USUARIO` en la línea `homepage` con tu nombre de usuario real de GitHub:

```json
"homepage": "https://TU_USUARIO.github.io/my-tasks-app"
```

Por ejemplo, si tu usuario es `juanperez`, debería quedar:
```json
"homepage": "https://juanperez.github.io/my-tasks-app"
```

### Paso 5: Instalar gh-pages

```bash
npm install --save-dev gh-pages
```

### Paso 6: Desplegar a GitHub Pages

```bash
npm run deploy
```

Este comando:
1. Construirá tu aplicación (`npm run build`)
2. Creará una rama `gh-pages` en tu repositorio
3. Subirá los archivos estáticos a GitHub Pages

### Paso 7: Activar GitHub Pages en GitHub

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En **Source**, selecciona la rama `gh-pages` y la carpeta `/ (root)`
5. Haz clic en **Save**

### Paso 8: Esperar y Verificar

- Espera unos minutos (puede tardar hasta 10 minutos)
- Tu sitio estará disponible en: `https://TU_USUARIO.github.io/my-tasks-app`

## 🔄 Actualizar el Sitio

Cada vez que hagas cambios y quieras actualizar el sitio:

```bash
# Hacer commit de tus cambios
git add .
git commit -m "Descripción de los cambios"

# Subir cambios a GitHub
git push

# Desplegar a GitHub Pages
npm run deploy
```

## ⚠️ Solución de Problemas

### Error: "gh-pages: command not found"
```bash
npm install --save-dev gh-pages
```

### Error: "Repository not found"
- Verifica que el nombre del repositorio en GitHub coincida con el que pusiste en `package.json`
- Verifica que tengas permisos de escritura en el repositorio

### El sitio no carga
- Espera unos minutos más (puede tardar hasta 10 minutos)
- Verifica que la rama `gh-pages` existe en tu repositorio
- Verifica que GitHub Pages esté activado en Settings > Pages

### Las rutas no funcionan
Si tienes rutas (como `/dashboard`), necesitarás configurar un archivo `404.html` que redirija a `index.html`. Esto es común en aplicaciones React con React Router.

## 📝 Notas Importantes

- **No subas archivos sensibles**: Nunca subas archivos `.env` con claves API o información sensible
- **El build se genera localmente**: `npm run deploy` construye la app en tu computadora y luego la sube
- **La rama `gh-pages` es automática**: No necesitas hacer nada manualmente con esta rama, `gh-pages` la crea y actualiza automáticamente

## 🎉 ¡Listo!

Una vez completados estos pasos, tu aplicación estará disponible públicamente en GitHub Pages.

