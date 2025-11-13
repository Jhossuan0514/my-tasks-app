# 📋 My Tasks App - Gestor de Tareas Profesional

Una aplicación moderna de gestión de tareas construida con React, con una interfaz elegante y funcionalidades completas para organizar tus tareas diarias.

## ✨ Características

- ✅ Crear, editar y eliminar tareas
- 🏷️ Sistema de prioridades (Alta, Media, Baja)
- 📅 Fechas límite para cada tarea
- 🔍 Búsqueda y filtrado de tareas
- 📊 Estadísticas de tareas (Pendientes, Completadas, Total)
- 🎨 Interfaz moderna con modo oscuro/claro
- 💾 Almacenamiento local (localStorage)
- 📱 Diseño responsive

## 🚀 Inicio Rápido

### Instalación

```bash
# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start
```

La aplicación se abrirá en [http://localhost:3000](http://localhost:3000)

### Construcción para Producción

```bash
# Crear build de producción
npm run build
```

## 📦 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Construye la app para producción
- `npm test` - Ejecuta los tests
- `npm run deploy` - Despliega a GitHub Pages

## 🌐 Desplegar en GitHub Pages

Para desplegar tu aplicación en GitHub Pages, sigue la guía completa en [DEPLOY.md](./DEPLOY.md)

**Resumen rápido:**

1. Crea un repositorio en GitHub
2. Actualiza `package.json` con tu usuario de GitHub en la línea `homepage`
3. Instala gh-pages: `npm install --save-dev gh-pages`
4. Despliega: `npm run deploy`
5. Activa GitHub Pages en Settings > Pages del repositorio

## 🛠️ Tecnologías Utilizadas

- **React** - Biblioteca de JavaScript para construir interfaces
- **Framer Motion** - Animaciones fluidas
- **CSS3** - Estilos personalizados y gradientes
- **LocalStorage** - Persistencia de datos local

## 📁 Estructura del Proyecto

```
my-tasks-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js      # Componente principal
│   │   ├── Sidebar.js        # Barra lateral
│   │   ├── Login.js          # Pantalla de login
│   │   └── SplashScreen.js   # Pantalla de inicio
│   ├── App.js                # Componente raíz
│   ├── index.js              # Punto de entrada
│   └── styles.css            # Estilos globales
├── package.json
└── README.md
```

## 📝 Uso

1. **Iniciar sesión**: Ingresa tu email para comenzar
2. **Crear tarea**: Haz clic en "+ Nueva tarea" y completa el formulario
3. **Gestionar tareas**: Usa los botones Completar, Editar o Eliminar
4. **Buscar**: Utiliza la barra de búsqueda para encontrar tareas específicas
5. **Filtrar**: Usa los menús desplegables para filtrar por estado o prioridad

## 🎨 Personalización

Los estilos principales están en `src/styles.css`. Puedes personalizar:
- Colores y temas
- Espaciado y tamaños
- Animaciones y transiciones

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ usando React

---

**Nota**: Esta aplicación utiliza localStorage para guardar las tareas. Los datos se almacenan localmente en tu navegador.
