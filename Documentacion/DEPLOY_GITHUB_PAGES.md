# 🚀 Deploy a GitHub Pages - Guía Rápida

## Pasos para Deploy

### 1. Build del Proyecto
```bash
npm run build
```

### 2. Verificar CNAME
```bash
# Debe existir el archivo
type dist\CNAME
# Debe mostrar: autopartes360.cl
```

### 3. Commit y Push
```bash
git add .
git commit -m "SEO optimization + GitHub Pages ready"
git push origin main
```

### 4. Activar GitHub Pages
1. Ir a: https://github.com/alejandro-arias-code/autopartes360
2. **Settings** > **Pages**
3. Source: **Deploy from a branch**
4. Branch: **main** / **/root**
5. Save

### 5. Configurar DNS en Hostinger

#### Ir a DNS Zone Editor:
1. Login: https://hostinger.cl
2. **Dominios** > **autopartes360.cl** > **DNS**

#### Agregar registros:
```
Tipo    Nombre    Valor                   TTL
A       @         185.199.108.153         3600
A       @         185.199.109.153         3600
A       @         185.199.110.153         3600
A       @         185.199.111.153         3600
CNAME   www       alejandro-arias-code.github.io  3600
```

#### Eliminar registros antiguos:
- Eliminar cualquier registro A o CNAME previo de @ y www

### 6. Esperar Propagación DNS
- Tiempo: 1-2 horas (puede llegar a 48 hrs)

### 7. Verificar DNS
```bash
# Windows
nslookup autopartes360.cl

# Debe mostrar una de estas IPs:
# 185.199.108.153
# 185.199.109.153
# 185.199.110.153
# 185.199.111.153
```

### 8. Activar HTTPS
1. En GitHub Pages settings
2. Check **Enforce HTTPS**
3. Esperar certificado (puede tomar 24 hrs)

### 9. Verificar Sitio
- Ir a: https://autopartes360.cl
- Debe cargar el sitio correctamente
- Verificar certificado SSL (candado verde)

## Solución de Problemas

### "Site not found"
- Esperar más tiempo (propagación DNS)
- Verificar que CNAME existe en /dist/
- Verificar DNS en Hostinger

### "Not Secure" / Sin HTTPS
- Esperar 24 horas
- Desactivar y reactivar "Enforce HTTPS"
- Limpiar caché del navegador

### Cambios no se ven
```bash
# Limpiar caché y rebuild
rm -rf dist
npm run build
git add .
git commit -m "Rebuild"
git push
```

## Comandos Útiles

```bash
# Build
npm run build

# Preview local del build
npm run preview

# Ver status de git
git status

# Ver archivos en dist
ls dist
```

## Verificaciones Post-Deploy

- [ ] Sitio carga en https://autopartes360.cl
- [ ] HTTPS activo (candado verde)
- [ ] Meta tags correctos (View Source)
- [ ] Imágenes cargan correctamente
- [ ] Sitemap accesible: /sitemap.xml
- [ ] Robots.txt accesible: /robots.txt

## Próximos Pasos

1. Registrar en Google Search Console
2. Enviar sitemap
3. Instalar Google Analytics
4. Crear imágenes OG/Twitter
5. Monitorear indexación

---

¡Listo! Tu sitio estará en línea en https://autopartes360.cl 🎉
