# 🌐 Configuración DNS Detallada - Hostinger para GitHub Pages

## 📋 Información del Proyecto

- **Dominio:** autopartes360.cl
- **Proveedor DNS:** Hostinger
- **Hosting:** GitHub Pages
- **Repositorio:** alejandro-arias-code/autopartes360

---

## 🎯 Objetivo

Conectar el dominio `autopartes360.cl` (comprado en Hostinger) con tu sitio desplegado en GitHub Pages.

---

## 📝 Pasos Detallados

### Paso 1: Acceder a Hostinger

1. Ve a: **https://hostinger.cl**
2. Haz clic en **Iniciar Sesión**
3. Ingresa tus credenciales

### Paso 2: Ir a Gestión de DNS

1. En el panel principal, busca **"Dominios"**
2. Selecciona **autopartes360.cl**
3. Click en **"DNS / Nameservers"** o **"Zona DNS"**

### Paso 3: Eliminar Registros Anteriores

**IMPORTANTE:** Antes de agregar los nuevos, elimina:

- ❌ Cualquier registro **A** existente de `@`
- ❌ Cualquier registro **CNAME** existente de `www`
- ❌ Registros de parking de Hostinger

**Mantén:**
- ✅ Registros MX (correo electrónico)
- ✅ Registros TXT (verificaciones)
- ✅ Otros registros que no sean A o CNAME de @ y www

---

### Paso 4: Agregar Registros A (GitHub Pages)

Haz clic en **"Agregar registro"** y añade **CUATRO** registros tipo A:

#### Registro A #1
```
Tipo:     A
Nombre:   @ (o dejar vacío)
Valor:    185.199.108.153
TTL:      3600 (o 1 hora)
```

#### Registro A #2
```
Tipo:     A
Nombre:   @
Valor:    185.199.109.153
TTL:      3600
```

#### Registro A #3
```
Tipo:     A
Nombre:   @
Valor:    185.199.110.153
TTL:      3600
```

#### Registro A #4
```
Tipo:     A
Nombre:   @
Valor:    185.199.111.153
TTL:      3600
```

---

### Paso 5: Agregar Registro CNAME para www

#### Registro CNAME
```
Tipo:     CNAME
Nombre:   www
Valor:    alejandro-arias-code.github.io
TTL:      3600
```

**IMPORTANTE:** 
- No agregues `https://` al valor
- No agregues `/` al final
- Solo el dominio: `alejandro-arias-code.github.io`

---

### Paso 6: Guardar Cambios

1. Haz clic en **"Guardar"** o **"Add Record"**
2. Confirma los cambios
3. Espera la propagación DNS

---

## ⏰ Tiempos de Propagación

| Servicio | Tiempo Estimado |
|----------|-----------------|
| Hostinger interno | 5-15 minutos |
| Propagación local (Chile) | 1-2 horas |
| Propagación global | 24-48 horas |

**Recomendación:** Espera al menos **2 horas** antes de preocuparte.

---

## ✅ Verificar Configuración DNS

### Método 1: Herramienta Online

1. Ve a: **https://www.whatsmydns.net**
2. Ingresa: `autopartes360.cl`
3. Selecciona tipo: **A**
4. Haz clic en **Search**

**Resultado esperado:**
- Debe mostrar las 4 IPs de GitHub Pages en diferentes ubicaciones

### Método 2: Comando en Windows

Abre PowerShell o CMD y ejecuta:

```bash
nslookup autopartes360.cl
```

**Resultado esperado:**
```
Servidor:  [tu DNS local]
Address:   [IP de tu router]

Respuesta no autoritativa:
Nombre:  autopartes360.cl
Addresses:  185.199.108.153
            185.199.109.153
            185.199.110.153
            185.199.111.153
```

### Método 3: dig (si tienes instalado)

```bash
dig autopartes360.cl +short
```

**Debe mostrar:**
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

---

## 🔧 Configurar GitHub Pages

### En tu Repositorio de GitHub:

1. Ve a: **https://github.com/alejandro-arias-code/autopartes360**
2. Click en **Settings**
3. En el menú lateral: **Pages**
4. En **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
   - Click **Save**

### Custom Domain:

1. En la misma página de GitHub Pages
2. Busca **"Custom domain"**
3. Ingresa: `autopartes360.cl`
4. Click **Save**
5. Espera que GitHub verifique el DNS (puede tomar 10-30 min)

### Enforce HTTPS:

**IMPORTANTE:** Solo puedes activar esto **DESPUÉS** de que DNS propague.

1. Una vez que el dominio esté verificado
2. Marca la casilla **"Enforce HTTPS"**
3. Espera 24 horas para el certificado SSL

Si da error:
- Desmarca la casilla
- Espera 1 hora
- Vuelve a marcarla

---

## 🚨 Solución de Problemas

### Problema 1: "DNS check unsuccessful"

**Causa:** DNS aún no ha propagado o está mal configurado.

**Solución:**
1. Verifica que los 4 registros A estén correctos
2. Espera 2 horas más
3. Limpia caché de DNS:
   ```bash
   ipconfig /flushdns
   ```
4. Intenta nuevamente

---

### Problema 2: Sitio carga pero sin HTTPS

**Causa:** Certificado SSL aún no generado.

**Solución:**
1. Espera 24 horas
2. En GitHub Pages, desmarca y marca "Enforce HTTPS"
3. Si persiste, elimina y vuelve a agregar el custom domain

---

### Problema 3: Aparece "404 - Page not found"

**Causa:** GitHub Pages no encuentra tu sitio.

**Solución:**
1. Verifica que `CNAME` esté en la carpeta `/dist/` después del build
2. Ejecuta:
   ```bash
   npm run build
   type dist\CNAME
   ```
3. Debe mostrar: `autopartes360.cl`
4. Si no existe:
   ```bash
   echo autopartes360.cl > public\CNAME
   npm run build
   ```

---

### Problema 4: www.autopartes360.cl no funciona

**Causa:** Registro CNAME mal configurado.

**Solución:**
1. Verifica el CNAME en Hostinger
2. Debe ser:
   - Nombre: `www`
   - Valor: `alejandro-arias-code.github.io`
3. Sin `https://` ni `/`

---

### Problema 5: Solo funciona con www o sin www

**Causa:** Configuración incompleta.

**Solución:**
1. En GitHub Pages, el custom domain debe ser **sin www**: `autopartes360.cl`
2. GitHub automáticamente redirigirá www a la versión sin www
3. Asegúrate de tener tanto los registros A como el CNAME

---

## 📊 Tabla de Configuración Final

| Tipo | Nombre | Valor | TTL | Estado |
|------|--------|-------|-----|--------|
| A | @ | 185.199.108.153 | 3600 | ✅ |
| A | @ | 185.199.109.153 | 3600 | ✅ |
| A | @ | 185.199.110.153 | 3600 | ✅ |
| A | @ | 185.199.111.153 | 3600 | ✅ |
| CNAME | www | alejandro-arias-code.github.io | 3600 | ✅ |

---

## 🎯 Checklist de Verificación

### En Hostinger:
- [ ] 4 registros A agregados con IPs correctas
- [ ] 1 registro CNAME para www
- [ ] Registros antiguos eliminados
- [ ] Cambios guardados

### En GitHub:
- [ ] GitHub Pages activado
- [ ] Branch: main / root
- [ ] Custom domain: autopartes360.cl
- [ ] DNS check: Success ✅
- [ ] Enforce HTTPS: Activado (después de 24hrs)

### Verificación:
- [ ] `nslookup autopartes360.cl` muestra IPs de GitHub
- [ ] https://autopartes360.cl carga correctamente
- [ ] https://www.autopartes360.cl redirige a la versión sin www
- [ ] Certificado SSL activo (candado verde)
- [ ] Meta tags visibles en View Source

---

## 🔗 URLs de Verificación

Una vez configurado todo, prueba:

- ✅ **http://autopartes360.cl** → debe redirigir a https
- ✅ **https://autopartes360.cl** → debe cargar el sitio
- ✅ **http://www.autopartes360.cl** → debe redirigir a https sin www
- ✅ **https://www.autopartes360.cl** → debe redirigir a versión sin www
- ✅ **https://autopartes360.cl/sitemap.xml** → debe mostrar sitemap
- ✅ **https://autopartes360.cl/robots.txt** → debe mostrar robots.txt

---

## 📞 Soporte

### Si nada funciona después de 48 horas:

**Contactar a Hostinger:**
- Chat: https://www.hostinger.cl/contacto
- Teléfono: +56 2 3210 1000
- Email: soporte@hostinger.cl

**Menciona:**
- "Quiero configurar DNS para GitHub Pages"
- "Necesito 4 registros A y 1 CNAME"
- Da las IPs: 185.199.108-111.153

---

## 🎉 ¡Éxito!

Una vez que todo funcione, verás:

1. **Tu sitio en:** https://autopartes360.cl
2. **Certificado SSL:** Candado verde
3. **Meta tags:** Visibles en código fuente
4. **Search Console:** Sitio verificado
5. **Google:** Indexando tu sitio en 7-14 días

---

**Última actualización:** 1 de diciembre 2025  
**Autor:** Autopartes360 Dev Team
