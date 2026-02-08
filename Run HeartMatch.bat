@echo off
title HeartMatch - AI Foster Care Companion
color 0B
cd /d "%~dp0"

echo.
echo  ============================================
echo       HeartMatch - AI Foster Care Companion
echo  ============================================
echo.

:: Check for node_modules
if not exist "node_modules" (
    echo  [INFO] First time setup - installing...
    call npm install
    echo.
)

echo  [INFO] Starting HeartMatch...
echo.
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:3001
echo.
echo  Press Ctrl+C to stop.
echo  ============================================
echo.

:: Start and open browser
start "" http://localhost:5173
call npm run dev
