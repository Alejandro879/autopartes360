# 🔧 Comandos Útiles - Autopartes360

## 📌 Comandos Principales

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev

# El servidor estará en:
# http://localhost:5173
```

### Producción
```bash
# Crear build optimizado
npm run build

# Previsualizar build localmente
npm run preview

# El preview estará en:
# http://localhost:4173
```

### Mantenimiento
```bash
# Instalar/actualizar dependencias
npm install

# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install

# En Windows:
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

## 🎨 Tailwind CSS

### Generar utilidades
```bash
# Tailwind compila automáticamente con Vite
# No necesitas comandos adicionales
```

### Purgar CSS no usado
```bash
# El build automáticamente purga CSS
npm run build
```

---

## 📦 Gestión de Dependencias

### Instalar nueva dependencia
```bash
# Dependencia de producción
npm install nombre-paquete

# Dependencia de desarrollo
npm install -D nombre-paquete
```

### Actualizar dependencias
```bash
# Ver paquetes desactualizados
npm outdated

# Actualizar todos
npm update

# Actualizar uno específico
npm update nombre-paquete
```

### Eliminar dependencia
```bash
npm uninstall nombre-paquete
```

---

## 🔍 Linting y Formato

### ESLint (si lo instalas)
```bash
# Instalar
npm install -D eslint

# Ejecutar
npm run lint
```

### Prettier (si lo instalas)
```bash
# Instalar
npm install -D prettier

# Formatear todo
npx prettier --write "src/**/*.{js,jsx,css}"
```

---

## 🧪 Testing (Opcional)

### Vitest
```bash
# Instalar
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Ejecutar tests
npm run test

# Con coverage
npm run test:coverage
```

---

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# Instalar CLI
npm install -g vercel

# Deploy
vercel

# Deploy a producción
vercel --prod
```

### Netlify
```bash
# Instalar CLI
npm install -g netlify-cli

# Deploy
netlify deploy

# Deploy a producción
netlify deploy --prod
```

### Build Manual
```bash
# Generar carpeta dist/
npm run build

# Subir contenido de dist/ a tu servidor
```

---

## 🗄️ Git

### Comandos básicos
```bash
# Ver estado
git status

# Agregar todos los cambios
git add .

# Commit
git commit -m "Descripción del cambio"

# Push a GitHub
git push origin main

# Pull cambios
git pull origin main
```

### Branches
```bash
# Crear nueva rama
git checkout -b feature/nueva-funcionalidad

# Cambiar de rama
git checkout main

# Mergear rama
git merge feature/nueva-funcionalidad

# Eliminar rama
git branch -d feature/nueva-funcionalidad
```

---

## 🔧 Solución de Problemas

### Puerto ocupado
```bash
# En Windows, liberar puerto 5173
netstat -ano | findstr :5173
taskkill /PID <numero-proceso> /F

# O usar otro puerto
npm run dev -- --port 3000
```

### Cache corrupto
```bash
# Limpiar cache de npm
npm cache clean --force

# Limpiar cache de Vite
rm -rf node_modules/.vite
# En Windows:
rmdir /s /q node_modules\.vite
```

### Errores de módulos
```bash
# Reinstalar todo
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 Análisis de Bundle

### Vite Bundle Visualizer
```bash
# Instalar
npm install -D rollup-plugin-visualizer

# Agregar a vite.config.js:
import { visualizer } from 'rollup-plugin-visualizer';

export default {
  plugins: [
    react(),
    visualizer()
  ]
}

# Generar reporte
npm run build
```

---

## 🌐 Variables de Entorno

### Desarrollo
```bash
# Crear archivo .env
cp .env.example .env

# Editar variables
# VITE_API_URL=http://localhost:3000
```

### Producción
```bash
# Crear .env.production
VITE_API_URL=https://api.autopartes360.cl
```

### Usar en código
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 🔐 Seguridad

### Auditar dependencias
```bash
# Buscar vulnerabilidades
npm audit

# Corregir automáticamente
npm audit fix

# Forzar corrección
npm audit fix --force
```

---

## 📱 Testing Responsivo

### Con ngrok (exponer localhost)
```bash
# Instalar
npm install -g ngrok

# Exponer puerto 5173
ngrok http 5173

# Acceder desde cualquier dispositivo con la URL generada
```

---

## 🎯 Workflows Comunes

### Agregar nueva página
```bash
# 1. Crear componente
touch src/components/NuevaPagina.jsx

# 2. Agregar en App.jsx o usar React Router

# 3. Probar
npm run dev
```

### Optimizar imágenes
```bash
# Instalar sharp (optimizador)
npm install sharp

# Usar en build process o manualmente
```

### Agregar fuentes
```bash
# Opción 1: Google Fonts (ya incluido en index.css)

# Opción 2: Fuentes locales
# Colocar en public/fonts/
# Importar en index.css
@font-face {
  font-family: 'MiFuente';
  src: url('/fonts/mifuente.woff2');
}
```

---

## 📈 Performance

### Analizar performance
```bash
# Lighthouse (Chrome DevTools)
# F12 > Lighthouse > Generate Report

# O con CLI
npm install -g lighthouse
lighthouse http://localhost:5173
```

### Optimizar bundle
```bash
# Lazy loading de componentes
const Component = lazy(() => import('./Component'));

# Code splitting automático con Vite
```

---

## 🔄 Actualizar React/Vite

```bash
# Ver versiones actuales
npm list react react-dom vite

# Actualizar a última versión
npm install react@latest react-dom@latest vite@latest
```

---

## 🎨 Personalizar Tailwind

```bash
# Generar archivo de configuración completo
npx tailwindcss init --full

# Agregar plugins
npm install -D @tailwindcss/forms
npm install -D @tailwindcss/typography
npm install -D @tailwindcss/aspect-ratio
```

---

## 📚 Recursos y Ayuda

### Documentación
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind: https://tailwindcss.com

### Comunidad
- Stack Overflow
- Discord de React
- GitHub Issues

---

## ⚡ Atajos de Teclado (VS Code)

```
Ctrl + P          - Buscar archivo
Ctrl + Shift + P  - Command Palette
Ctrl + B          - Toggle sidebar
Ctrl + J          - Toggle terminal
Ctrl + `          - Toggle terminal
F2                - Rename symbol
Alt + ↑/↓         - Mover línea
Ctrl + D          - Seleccionar siguiente coincidencia
```

---

## 🎯 Checklist Diario de Desarrollo

- [ ] `git pull origin main` (actualizar código)
- [ ] `npm run dev` (iniciar servidor)
- [ ] Hacer cambios
- [ ] Probar en navegador
- [ ] `git add .`
- [ ] `git commit -m "Descripción"`
- [ ] `git push origin main`

---

**¡Guarda este archivo como referencia rápida!** 📌
