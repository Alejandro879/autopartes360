@echo off
echo ========================================
echo VERIFICACION SEO - AUTOPARTES360
echo ========================================
echo.

echo [1/6] Verificando estructura de archivos...
if exist "public\_headers" (
    echo [OK] Archivo _headers existe
) else (
    echo [ERROR] Archivo _headers no encontrado
)

if exist "public\favicon.svg" (
    echo [OK] Favicon SVG existe
) else (
    echo [ERROR] Favicon SVG no encontrado
)

if exist "public\sitemap.xml" (
    echo [OK] Sitemap existe
) else (
    echo [WARN] Sitemap no encontrado
)

if exist "public\robots.txt" (
    echo [OK] Robots.txt existe
) else (
    echo [ERROR] Robots.txt no encontrado
)

echo.
echo [2/6] Verificando configuracion de Vite...
findstr /C:"cssCodeSplit" vite.config.js >nul
if %errorlevel%==0 (
    echo [OK] CSS Code Split configurado
) else (
    echo [WARN] CSS Code Split no configurado
)

findstr /C:"manualChunks" vite.config.js >nul
if %errorlevel%==0 (
    echo [OK] Manual Chunks configurado
) else (
    echo [WARN] Manual Chunks no configurado
)

echo.
echo [3/6] Verificando meta tags en index.html...
findstr /C:"Google Analytics" index.html >nul
if %errorlevel%==0 (
    echo [OK] Google Analytics encontrado
) else (
    echo [ERROR] Google Analytics no encontrado
)

findstr /C:"G-XXXXXXXXXX" index.html >nul
if %errorlevel%==0 (
    echo [WARN] Google Analytics usa ID placeholder - Actualizar con ID real!
) else (
    echo [OK] Google Analytics configurado con ID real
)

findstr /C:"canonical" index.html >nul
if %errorlevel%==0 (
    echo [OK] Canonical tag encontrado
) else (
    echo [ERROR] Canonical tag no encontrado
)

findstr /C:"preconnect" index.html >nul
if %errorlevel%==0 (
    echo [OK] Preconnect configurado
) else (
    echo [ERROR] Preconnect no configurado
)

echo.
echo [4/6] Verificando componentes React...
findstr /C:"motion.h1" src\components\Hero.jsx >nul
if %errorlevel%==0 (
    echo [OK] H1 tag encontrado en Hero
) else (
    echo [ERROR] H1 tag no encontrado en Hero
)

findstr /C:"loading=" src\components\Hero.jsx >nul
if %errorlevel%==0 (
    echo [OK] Lazy loading implementado en Hero
) else (
    echo [ERROR] Lazy loading no implementado en Hero
)

findstr /C:"loading=" src\components\FeaturedProducts.jsx >nul
if %errorlevel%==0 (
    echo [OK] Lazy loading implementado en FeaturedProducts
) else (
    echo [ERROR] Lazy loading no implementado en FeaturedProducts
)

echo.
echo [5/6] Verificando documentacion...
if exist "Documentacion\PASOS_MANUALES_SEO.md" (
    echo [OK] Guia de pasos manuales existe
) else (
    echo [ERROR] Guia de pasos manuales no encontrada
)

if exist "Documentacion\RESUMEN_CORRECCIONES_SEO.md" (
    echo [OK] Resumen de correcciones existe
) else (
    echo [ERROR] Resumen de correcciones no encontrado
)

if exist "Documentacion\CHECKLIST_SEO_ACCIONES.md" (
    echo [OK] Checklist de acciones existe
) else (
    echo [ERROR] Checklist de acciones no encontrado
)

echo.
echo [6/6] Verificando dependencias...
if exist "node_modules" (
    echo [OK] Dependencias instaladas
) else (
    echo [WARN] Dependencias no instaladas - Ejecutar: npm install
)

echo.
echo ========================================
echo VERIFICACION COMPLETADA
echo ========================================
echo.
echo PROXIMOS PASOS:
echo 1. Reemplazar G-XXXXXXXXXX con tu ID real de Google Analytics
echo 2. Crear favicons profesionales (ver PASOS_MANUALES_SEO.md)
echo 3. Configurar SPF Record en DNS
echo 4. Ejecutar: npm run build
echo 5. Verificar con Lighthouse en produccion
echo.
pause
