@echo off
cd dist
echo.
echo ================================================
echo   Pausa Activa Timer
echo ================================================
echo.
echo Abriendo la aplicacion en tu navegador...
echo Servidor corriendo en: http://localhost:8080
echo.
echo Presiona Ctrl+C para detener el servidor
echo ================================================
echo.
start http://localhost:8080
python -m http.server 8080 2>nul || (
  echo Python no encontrado. Intentando con node...
  npx --yes http-server -p 8080 -o
)
