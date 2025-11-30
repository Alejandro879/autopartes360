# 🚗 Autopartes360 - E-commerce de Repuestos

Página web completa de e-commerce especializada en repuestos para vehículos de las marcas: **CHERY, MG, FOTON, MAXUS, CHANGAN y CHEVROLET**.

## 🎨 Características del Diseño

- **Diseño Moderno y Minimalista**: Estilo premium con espacios amplios
- **Paleta de Colores**: Negro, blanco, rojo (#E53935) y gris claro
- **Totalmente Responsive**: Adaptado para desktop, tablet y móvil
- **Componentes Reutilizables**: Arquitectura modular con React

## 🛠️ Tecnologías Utilizadas

- **React 18**: Framework principal
- **Vite**: Build tool ultra rápido
- **Tailwind CSS v3**: Framework de utilidades CSS
- **Lucide React**: Iconos modernos y ligeros

## 📦 Componentes Principales

### Header
- Barra superior con mensajes promocionales
- Logo y buscador central
- Navegación por marcas
- Iconos de carrito, usuario y favoritos
- Botón CTA "Vender"

### Hero
- Banner principal con oferta destacada (30% OFF)
- Tarjeta de producto con precios
- Indicadores de slider

### SearchByVehicle
- Búsqueda avanzada por:
  - Año
  - Marca
  - Modelo
  - Motor

### Categories
- Grid de 10 categorías destacadas
- Iconos visuales con colores personalizados
- Efectos hover suaves

### FeaturedProducts
- Galería de productos con filtros por marca
- Tarjetas con información detallada
- Precios con descuentos visibles
- Botón "Agregar al Carrito"

### Deals
- Sección de ofertas semanales
- Contador de tiempo limitado
- Grid de marcas disponibles
- CTA de contacto

### Footer
- 4 columnas de información
- Enlaces a redes sociales
- Suscripción a newsletter
- Información de contacto

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/alejandro-arias-code/autopartes360.git
cd autopartes360
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

## 📝 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Genera build de producción
- `npm run preview` - Previsualiza build de producción
- `npm run lint` - Ejecuta linter

## 🎯 Estructura del Proyecto

```
autopartes360/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── SearchByVehicle.jsx
│   │   ├── Categories.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── Deals.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🌐 Mercado Objetivo

- **País**: Chile 🇨🇱
- **Moneda**: CLP (Pesos Chilenos)
- **Envíos**: Gratis sobre CLP $100.000

## 🎨 Paleta de Colores

```css
--primary: #E53935 (Rojo)
--dark: #1a1a1a (Negro)
--light: #f5f5f5 (Gris claro)
--white: #ffffff (Blanco)
```

## 📱 Características UX/UI

- Tipografía: Inter (Google Fonts)
- Tarjetas con sombras suaves
- Transiciones fluidas
- Efectos hover interactivos
- Diseño mobile-first

## 🔧 Personalización

Para modificar los colores principales, edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#E53935',
      dark: '#1a1a1a',
      light: '#f5f5f5',
    },
  },
}
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

Alejandro Arias  
GitHub: [@alejandro-arias-code](https://github.com/alejandro-arias-code)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

⭐ Si te gustó este proyecto, dale una estrella en GitHub!

