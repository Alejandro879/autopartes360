# ✅ CHECKLIST SEO - AUTOPARTES360

## 🎯 CORRECCIONES IMPLEMENTADAS AUTOMÁTICAMENTE

### 🔴 ALTA PRIORIDAD
- [x] **H1 y H2 Tags optimizados**
  - [x] Hero usa H1 con keywords relevantes
  - [x] Todas las secciones usan H2 correctamente
  - [x] Estructura semántica mejorada

- [x] **Keywords en Title, Meta y Headers**
  - [x] Title tag optimizado
  - [x] Meta description con keywords
  - [x] Keywords en H1 y H2

- [x] **Imágenes optimizadas**
  - [x] Lazy loading implementado
  - [x] Atributos width/height agregados
  - [x] Formatos modernos parcialmente implementados

- [x] **Render-blocking resources**
  - [x] Preconnect configurado
  - [x] DNS prefetch configurado
  - [x] Preload para recursos críticos
  - [x] Code splitting configurado

### 🟠 MEDIA PRIORIDAD
- [x] **Imágenes sin distorsión**
  - [x] Object-contain/cover aplicado
  - [x] Aspect ratio mantenido

- [x] **Imágenes del tamaño correcto**
  - [x] Dimensiones explícitas
  - [x] Responsive con Tailwind

- [x] **Google Analytics instalado**
  - [x] Script agregado
  - [ ] ⚠️ **ID real pendiente** (ver abajo)

### 🟡 BAJA PRIORIDAD
- [x] **Canonical único**
  - [x] Eliminado duplicado
  - [x] Solo uno en index.html

- [x] **HTTP Requests optimizados**
  - [x] Code splitting
  - [x] Lazy loading
  - [x] Minificación

- [x] **Favicon configurado**
  - [x] SVG creado
  - [x] Referencias en HTML
  - [ ] ⚠️ **Crear versiones PNG profesionales** (opcional)

- [x] **Security Headers**
  - [x] Archivo _headers creado
  - [ ] ⚠️ **Verificar aplicación en producción**

---

## 🔧 ACCIONES MANUALES REQUERIDAS

### 🔴 CRÍTICO - Hacer AHORA

#### 1. Google Analytics - ID Real
**Estado**: ⏳ Pendiente  
**Tiempo estimado**: 5 minutos  
**Prioridad**: 🔴 Alta

**Pasos**:
1. [ ] Ir a https://analytics.google.com/
2. [ ] Crear propiedad para autopartes360.cl
3. [ ] Copiar ID de medición (G-XXXXXXXXXX)
4. [ ] Reemplazar en `index.html` líneas 130 y 135
5. [ ] Verificar en Chrome DevTools > Network > analytics

**Código a modificar**:
```html
<!-- index.html líneas 130-135 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=TU_ID_AQUI"></script>
<script>
  gtag('config', 'TU_ID_AQUI');
</script>
```

---

### 🟠 IMPORTANTE - Hacer esta semana

#### 2. Favicon Profesional
**Estado**: ⏳ Pendiente  
**Tiempo estimado**: 15 minutos  
**Prioridad**: 🟠 Media

**Opción A - Generador Online** (Recomendado):
1. [ ] Ir a https://realfavicongenerator.net/
2. [ ] Subir logo de Autopartes360
3. [ ] Descargar paquete completo
4. [ ] Copiar archivos a `/public`

**Opción B - Manual**:
1. [ ] Crear favicon.ico (16x16, 32x32)
2. [ ] Crear favicon-16x16.png
3. [ ] Crear favicon-32x32.png
4. [ ] Crear apple-touch-icon.png (180x180)
5. [ ] Crear android-chrome-192x192.png
6. [ ] Crear android-chrome-512x512.png

**Verificación**:
- [ ] Favicon visible en pestaña del navegador
- [ ] Icon visible al guardar en favoritos
- [ ] Icon visible en dispositivos móviles

---

#### 3. SPF Record (DNS)
**Estado**: ⏳ Pendiente  
**Tiempo estimado**: 10 minutos  
**Prioridad**: 🟠 Media

**Pasos**:
1. [ ] Acceder al panel DNS de tu hosting
2. [ ] Ir a "Administrar DNS" o "DNS Management"
3. [ ] Agregar registro TXT con estos valores:
   ```
   Tipo: TXT
   Nombre: @ (o tu dominio)
   Valor: v=spf1 include:_spf.google.com ~all
   TTL: 3600
   ```
4. [ ] Guardar cambios
5. [ ] Esperar propagación (hasta 48 horas)

**Verificación**:
- [ ] Verificar en https://mxtoolbox.com/spf.aspx

---

### 🟡 OPCIONAL - Mejoras adicionales

#### 4. Security Headers (Cloudflare)
**Estado**: ⏳ Pendiente  
**Tiempo estimado**: 20 minutos  
**Prioridad**: 🟡 Baja  
**Nota**: Solo necesario si usas GitHub Pages

**Si usas Cloudflare**:
1. [ ] Crear cuenta en Cloudflare (gratis)
2. [ ] Agregar dominio autopartes360.cl
3. [ ] Cambiar nameservers en tu hosting
4. [ ] Ir a Rules > Transform Rules > HTTP Response Headers
5. [ ] Agregar headers de seguridad:
   ```
   Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
   X-Frame-Options: SAMEORIGIN
   X-Content-Type-Options: nosniff
   X-XSS-Protection: 1; mode=block
   ```

**Verificación**:
- [ ] Verificar en https://securityheaders.com/

---

#### 5. Convertir Imágenes a WebP/AVIF
**Estado**: ⏳ Pendiente  
**Tiempo estimado**: 30-60 minutos  
**Prioridad**: 🟡 Baja (pero alto impacto en performance)

**Herramientas**:
- Online: https://squoosh.app/
- Batch: https://cloudconvert.com/
- CLI: `npm install -g sharp-cli`

**Imágenes a convertir**:
- [ ] freno.png → freno.webp + freno.avif
- [ ] filtro.png → filtro.webp + filtro.avif
- [ ] amortiguadores.png → amortiguadores.webp + amortiguadores.avif
- [ ] aceite.png → aceite.webp + aceite.avif
- [ ] baterias.png → baterias.webp + baterias.avif
- [ ] correa.png → correa.webp + correa.avif
- [ ] bomba_agua.png → bomba_agua.webp + bomba_agua.avif
- [ ] accesorio.png → accesorio.webp + accesorio.avif
- [ ] neumaticos.png → neumaticos.webp + neumaticos.avif
- [ ] iluminacion.png → iluminacion.webp + iluminacion.avif

**Implementación**:
```jsx
<picture>
  <source srcset="imagen.avif" type="image/avif" />
  <source srcset="imagen.webp" type="image/webp" />
  <img src="imagen.png" alt="Descripción" />
</picture>
```

**Verificación**:
- [ ] PageSpeed Insights muestra mejora en performance
- [ ] Tamaño de página reducido significativamente

---

## 🧪 VERIFICACIÓN Y TESTING

### Antes de Deploy
- [ ] `npm run build` ejecuta sin errores
- [ ] Lighthouse Score > 90 en local
- [ ] No hay errores en consola del navegador

### Después de Deploy
- [ ] Google Search Console configurado
- [ ] Sitemap enviado a Google
- [ ] Lighthouse Score en producción > 90
- [ ] PageSpeed Insights - Performance > 90
- [ ] Security Headers verificados
- [ ] Favicon visible correctamente
- [ ] Google Analytics recibiendo datos

---

## 📊 MÉTRICAS OBJETIVO

| Métrica | Objetivo | Estado Actual |
|---------|----------|---------------|
| Lighthouse Performance | > 90 | ⏳ Verificar |
| Lighthouse SEO | > 95 | ⏳ Verificar |
| Lighthouse Accessibility | > 90 | ⏳ Verificar |
| Lighthouse Best Practices | > 90 | ⏳ Verificar |
| PageSpeed Mobile | > 85 | ⏳ Verificar |
| PageSpeed Desktop | > 90 | ⏳ Verificar |
| Security Headers | A+ | ⏳ Verificar |

---

## 📅 TIMELINE RECOMENDADO

### Hoy (1 diciembre 2025)
- [ ] Configurar Google Analytics ID
- [ ] Crear favicon profesional

### Esta semana
- [ ] Configurar SPF Record
- [ ] Verificar Security Headers en producción

### Este mes
- [ ] Convertir imágenes a WebP/AVIF
- [ ] Configurar Cloudflare (si es necesario)
- [ ] Monitorear métricas en Google Analytics

---

## 🔗 RECURSOS ÚTILES

- [Google Analytics](https://analytics.google.com/)
- [Google Search Console](https://search.google.com/search-console)
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Squoosh - Convertir imágenes](https://squoosh.app/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Security Headers Test](https://securityheaders.com/)
- [MXToolbox SPF Check](https://mxtoolbox.com/spf.aspx)

---

**Última actualización**: 1 diciembre 2025  
**Próxima revisión**: Después de completar acciones críticas

---

## 💡 NOTAS IMPORTANTES

1. **Google Analytics**: Es la acción más importante. Sin el ID real, no podrás monitorear el tráfico.

2. **SPF Record**: Protege tu dominio de spam. No afecta SEO directamente pero es importante para seguridad.

3. **Imágenes WebP/AVIF**: Tienen el mayor impacto en performance. Priorizar si el sitio carga lento.

4. **Security Headers**: Si usas Netlify/Vercel, ya están configurados. Si usas GitHub Pages, necesitas Cloudflare.

5. **Favicon**: Mejora la imagen profesional pero no afecta SEO directamente.
