@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   FONTANA NOIR - Servidor de desarrollo
echo   Veras la landing en:  http://localhost:3009
echo   Los cambios se recargan solos (no cierres esta ventana).
echo   Para detener: presiona Ctrl + C  o cierra la ventana.
echo ==================================================
echo.

REM Abre Chrome en localhost cuando el servidor este listo (espera 7s en segundo plano).
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 7; try { Start-Process 'chrome' 'http://localhost:3009' } catch { Start-Process 'http://localhost:3009' }"

call npm run dev
