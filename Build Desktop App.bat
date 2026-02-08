@echo off
title HeartMatch - Build Desktop App
color 0B
cd /d "%~dp0"

echo.
echo  ============================================
echo     HeartMatch Desktop App Builder
echo  ============================================
echo.
echo  This will build a native Windows desktop app
echo  using Tauri (Rust + WebView).
echo.
echo  Requirements:
echo    - Rust (rustup.rs)
echo    - Node.js
echo.

:: Check for Rust
where rustc >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Rust is not installed!
    echo.
    echo Please install Rust from: https://rustup.rs/
    echo.
    echo Run this in PowerShell:
    echo   winget install Rustlang.Rustup
    echo.
    pause
    exit /b 1
)

:: Check for Node
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install from: https://nodejs.org/
    pause
    exit /b 1
)

:: Install dependencies if needed
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
)

echo.
echo [INFO] Building HeartMatch Desktop App...
echo This may take several minutes on first build.
echo.

call npm run tauri:build

if %errorlevel% equ 0 (
    echo.
    echo  ============================================
    echo     BUILD SUCCESSFUL!
    echo  ============================================
    echo.
    echo  Your desktop app is ready at:
    echo  src-tauri\target\release\HeartMatch.exe
    echo.
    echo  Installer located at:
    echo  src-tauri\target\release\bundle\
    echo.
) else (
    echo.
    echo [ERROR] Build failed. Check the errors above.
    echo.
)

pause
