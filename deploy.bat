@echo off
REM =====================================================
REM Script de Deploy Automático para GitHub Pages
REM Autopartes360.cl
REM =====================================================

echo.
echo ========================================
echo   DEPLOY AUTOPARTES360 - GitHub Pages
echo ========================================
echo.

REM Verificar que estamos en el directorio correcto
if not exist "package.json" (
    echo ERROR: No se encontro package.json
    echo Asegurate de ejecutar este script desde la raiz del proyecto
    pause
    exit /b 1
)

echo [1/5] Verificando archivos SEO...
if not exist "public\CNAME" (
    echo ERROR: Falta public\CNAME
    pause
    exit /b 1
)
if not exist "public\sitemap.xml" (
    echo ERROR: Falta public\sitemap.xml
    pause
    exit /b 1
)
if not exist "public\robots.txt" (
    echo ERROR: Falta public\robots.txt
    pause
    exit /b 1
)
echo [OK] Archivos SEO verificados
echo.

echo [2/5] Limpiando build anterior...
if exist "dist" rmdir /s /q dist
echo [OK] Build anterior eliminado
echo.

echo [3/5] Generando build de produccion...
call npm run build
if errorlevel 1 (
    echo ERROR: Fallo el build
    pause
    exit /b 1
)
echo [OK] Build generado exitosamente
echo.

echo [4/5] Verificando CNAME en dist...
if not exist "dist\CNAME" (
    echo ADVERTENCIA: CNAME no se copio a dist
    echo Copiando manualmente...
    copy public\CNAME dist\CNAME
)
type dist\CNAME
echo [OK] CNAME verificado
echo.

echo [5/5] Desplegando a GitHub...
git add .
git status
echo.
set /p commit_msg="Mensaje de commit (o Enter para usar por defecto): "
if "%commit_msg%"=="" set commit_msg=Deploy production build with SEO optimization

git commit -m "%commit_msg%"
git push origin main

if errorlevel 1 (
    echo.
    echo ERROR: Fallo el push a GitHub
    echo Verifica tu conexion y credenciales
    pause
    exit /b 1
)

echo.
echo ========================================
echo   DEPLOY COMPLETADO EXITOSAMENTE!
echo ========================================
echo.
echo Proximos pasos:
echo.
echo 1. Espera 2-5 minutos para que GitHub Pages actualice
echo 2. Verifica tu sitio en: https://autopartes360.cl
echo 3. Si no funciona, verifica DNS en Hostinger
echo.
echo Monitoreo:
echo - GitHub Actions: https://github.com/alejandro-arias-code/autopartes360/actions
echo - DNS Checker: https://www.whatsmydns.net/#A/autopartes360.cl
echo.
pause
