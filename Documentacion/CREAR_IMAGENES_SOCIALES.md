# 🎨 Guía para Crear Imágenes Sociales - Autopartes360

## 📋 Imágenes Necesarias

### 1. Open Graph Image (Facebook/WhatsApp/LinkedIn)
- **Archivo:** `public/og-image.jpg`
- **Tamaño:** 1200 x 630 px
- **Formato:** JPG (optimizado)
- **Peso:** < 300 KB

### 2. Twitter Card Image
- **Archivo:** `public/twitter-image.jpg`
- **Tamaño:** 800 x 418 px
- **Formato:** JPG
- **Peso:** < 200 KB

### 3. Favicons
- **favicon.ico:** 32x32 px
- **favicon-16x16.png:** 16x16 px
- **favicon-32x32.png:** 32x32 px
- **apple-touch-icon.png:** 180x180 px
- **android-chrome-192x192.png:** 192x192 px
- **android-chrome-512x512.png:** 512x512 px

---

## 🎨 Diseño de OG Image (1200x630)

### Opción 1: Usar Canva (Gratis)

1. **Ir a:** https://www.canva.com
2. **Crear diseño:** 1200 x 630 px (tamaño personalizado)
3. **Elementos a incluir:**

```
┌─────────────────────────────────────────────────┐
│                                                 │
│         [LOGO AUTOPARTES360]                    │
│                                                 │
│     REPUESTOS PARA TU VEHÍCULO                  │
│                                                 │
│   ✓ CHERY  ✓ MG  ✓ FOTON                       │
│   ✓ MAXUS  ✓ CHANGAN  ✓ CHEVROLET              │
│                                                 │
│        🚚 Envíos gratis sobre $100.000          │
│                                                 │
│           autopartes360.cl                      │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Colores:**
- Fondo: Degradado de rojo (#E53935) a negro (#1a1a1a)
- Texto: Blanco (#ffffff)
- Logos: Blanco con opacidad

**Tipografía:**
- Título: Montserrat Bold o Arial Black
- Subtítulos: Roboto o Arial
- Tamaño: Grande y legible

### Opción 2: Photoshop/GIMP

**Plantilla:**
```
Documento: 1200 x 630 px, 72 dpi, RGB

Capas:
1. Fondo: Degradado rojo a negro
2. Logo: Centrado arriba (300 x 100 px aprox)
3. Texto principal: "REPUESTOS PARA TU VEHÍCULO" (60 pt)
4. Marcas: Lista con checkmarks (40 pt)
5. CTA: "Envíos gratis" (30 pt)
6. URL: "autopartes360.cl" (35 pt)
```

### Opción 3: Figma (Profesional)

Template link: https://www.figma.com/community/file/social-media-templates

**Buscar:** "Open Graph template 1200x630"

---

## 🐦 Diseño de Twitter Image (800x418)

Mismos elementos pero más compacto:

```
┌───────────────────────────────────┐
│    [LOGO AUTOPARTES360]           │
│                                   │
│  REPUESTOS AUTOMOTRICES           │
│  CHERY · MG · FOTON               │
│  MAXUS · CHANGAN · CHEVROLET      │
│                                   │
│  autopartes360.cl                 │
└───────────────────────────────────┘
```

---

## 🖼️ Crear Favicons

### Opción 1: Herramienta Online (Más fácil)

**Realfavicongenerator.net:**
1. Ir a: https://realfavicongenerator.net
2. Subir logo (mínimo 260x260 px, fondo transparente PNG)
3. Configurar opciones:
   - iOS: Background color #E53935
   - Android: Theme color #E53935
   - Windows: Tile color #E53935
4. Generar y descargar
5. Extraer archivos en `/public/`

### Opción 2: Favicon.io

1. Ir a: https://favicon.io
2. Opciones:
   - **Text to favicon:** Escribe "A360"
   - **Image to favicon:** Sube tu logo
   - **Emoji to favicon:** Usa 🚗
3. Customizar:
   - Font: Roboto Bold
   - Color: #E53935
   - Background: #1a1a1a
4. Descargar y extraer en `/public/`

---

## 📐 Especificaciones Técnicas

### OG Image (og-image.jpg)
```
Ancho: 1200 px
Alto: 630 px
Ratio: 1.91:1
Formato: JPG
Calidad: 85%
Peso máximo: 300 KB
```

**Safe zone (texto):**
- Margen superior: 80 px
- Margen inferior: 80 px
- Margen izquierdo/derecho: 120 px

### Twitter Image (twitter-image.jpg)
```
Ancho: 800 px
Alto: 418 px
Ratio: 1.91:1
Formato: JPG
Calidad: 85%
Peso máximo: 200 KB
```

---

## 🎨 Paleta de Colores Autopartes360

```css
/* Colores principales */
Rojo principal:    #E53935
Rojo oscuro:       #c62828
Negro:             #1a1a1a
Blanco:            #ffffff
Gris claro:        #f5f5f5
Gris medio:        #6b7280
```

**Degradados sugeridos:**
```css
/* Degradado 1 - Rojo a negro */
linear-gradient(135deg, #E53935 0%, #1a1a1a 100%)

/* Degradado 2 - Rojo dinámico */
linear-gradient(135deg, #E53935 0%, #c62828 100%)

/* Degradado 3 - Con overlay */
linear-gradient(135deg, rgba(229, 57, 53, 0.9) 0%, rgba(26, 26, 26, 0.9) 100%)
```

---

## ✅ Checklist de Imágenes

### Imágenes Sociales
- [ ] og-image.jpg (1200x630) guardado en `/public/`
- [ ] twitter-image.jpg (800x418) guardado en `/public/`
- [ ] Peso de imágenes optimizado (< 300 KB)
- [ ] Probado en Facebook Debugger
- [ ] Probado en Twitter Card Validator

### Favicons
- [ ] favicon.ico en `/public/`
- [ ] favicon-16x16.png en `/public/`
- [ ] favicon-32x32.png en `/public/`
- [ ] apple-touch-icon.png en `/public/`
- [ ] android-chrome-192x192.png en `/public/`
- [ ] android-chrome-512x512.png en `/public/`

---

## 🧪 Testing de Imágenes

### Facebook Sharing Debugger
1. Ir a: https://developers.facebook.com/tools/debug/
2. Ingresar: https://autopartes360.cl
3. Click "Debug"
4. Ver preview de la imagen OG
5. Si no aparece: Click "Scrape Again"

### Twitter Card Validator
1. Ir a: https://cards-dev.twitter.com/validator
2. Ingresar: https://autopartes360.cl
3. Ver preview de Twitter Card

### LinkedIn Post Inspector
1. Ir a: https://www.linkedin.com/post-inspector/
2. Ingresar: https://autopartes360.cl
3. Ver preview

---

## 📏 Dimensiones de Redes Sociales

| Red Social | Tamaño Óptimo | Ratio |
|------------|---------------|-------|
| Facebook Feed | 1200 x 630 | 1.91:1 |
| Facebook Story | 1080 x 1920 | 9:16 |
| Instagram Feed | 1080 x 1080 | 1:1 |
| Instagram Story | 1080 x 1920 | 9:16 |
| Twitter Card | 800 x 418 | 1.91:1 |
| LinkedIn | 1200 x 627 | 1.91:1 |
| WhatsApp | 1200 x 630 | 1.91:1 |

---

## 💡 Tips de Diseño

### 1. Contraste
- ✅ Texto blanco sobre fondo oscuro
- ✅ Fondo rojo con texto blanco
- ❌ Texto gris sobre gris

### 2. Legibilidad
- ✅ Fuente mínima: 30 pt
- ✅ Máximo 3 colores
- ✅ Espacios amplios entre elementos
- ❌ Demasiado texto

### 3. Brand Consistency
- ✅ Usar colores de marca
- ✅ Logo siempre visible
- ✅ Tipografía consistente
- ❌ Cambiar estilo en cada imagen

### 4. Mobile-First
- ✅ Elementos centrados
- ✅ Texto grande
- ✅ Logo visible en preview pequeño
- ❌ Detalles muy pequeños

---

## 🚀 Deployment Post-Imágenes

Después de crear las imágenes:

```bash
# 1. Colocar imágenes en /public/
# 2. Rebuild
npm run build

# 3. Verificar
type dist\og-image.jpg
# Debe existir

# 4. Deploy
npm run deploy

# 5. Limpiar caché de redes sociales
# Facebook Debugger > Scrape Again
# Twitter Validator > Preview Card
```

---

## 📊 Herramientas Gratuitas Recomendadas

### Diseño
- **Canva:** https://www.canva.com (Gratis)
- **Figma:** https://www.figma.com (Gratis)
- **Photopea:** https://www.photopea.com (Photoshop online gratis)

### Optimización
- **TinyPNG:** https://tinypng.com (Comprimir imágenes)
- **Squoosh:** https://squoosh.app (Comprimir y convertir)
- **ImageOptim:** https://imageoptim.com (Mac)

### Testing
- **Facebook Debugger:** https://developers.facebook.com/tools/debug/
- **Twitter Validator:** https://cards-dev.twitter.com/validator
- **LinkedIn Inspector:** https://www.linkedin.com/post-inspector/

### Favicons
- **RealFaviconGenerator:** https://realfavicongenerator.net
- **Favicon.io:** https://favicon.io

---

## 🎯 Ejemplo de Prompt para IA (si usas DALL-E/Midjourney)

```
Create a modern e-commerce banner for auto parts store
- Size: 1200x630 pixels
- Red gradient background (#E53935 to black)
- White text: "REPUESTOS PARA TU VEHÍCULO"
- Brand logos: CHERY, MG, FOTON, MAXUS, CHANGAN, CHEVROLET
- Clean, minimalist design
- Professional automotive theme
- URL at bottom: autopartes360.cl
```

---

**Última actualización:** 1 de diciembre 2025  
**Próximo paso:** Crear las imágenes y agregarlas a `/public/`
