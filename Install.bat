@echo off
title HeartMatch - Installation
color 0B
cd /d "%~dp0"

echo.
echo  ============================================
echo       HeartMatch Installation
echo  ============================================
echo.
echo  Installing dependencies...
echo.

call npm install

echo.
echo  ============================================
echo       Installation Complete!
echo  ============================================
echo.
echo  You can now run HeartMatch by double-clicking:
echo    - HeartMatch.bat
echo    - Run HeartMatch.bat
echo    - launcher.bat
echo.
pause
