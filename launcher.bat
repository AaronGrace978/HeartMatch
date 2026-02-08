@echo off
title HeartMatch Launcher
color 0B
mode con: cols=70 lines=35

:menu
cls
echo.
echo  ============================================
echo     _   _                 _   __  __       _       _     
echo    ^| ^| ^| ^| ___  __ _ _ __^| ^|_^|  \/  ^| __ _^| ^|_ ___^| ^|__  
echo    ^| ^|_^| ^|/ _ \/ _` ^| '__^| __^| ^|\/^| ^|/ _` ^| __/ __^| '_ \ 
echo    ^|  _  ^|  __/ (_^| ^| ^|  ^| ^|_^| ^|  ^| ^| (_^| ^| ^|^| (__^| ^| ^| ^|
echo    ^|_^| ^|_^|\___^|\__,_^|_^|   \__^|_^|  ^|_^|\__,_^|\__\___^|_^| ^|_^|
echo.                                                        
echo  ============================================
echo     AI Companion for Foster Care Youth
echo  ============================================
echo.
echo   [1] Start HeartMatch (Web App)
echo.
echo   [2] Build Desktop App (Tauri)
echo.
echo   [3] Install Dependencies
echo.
echo   [4] View Crisis Resources
echo.
echo   [5] Open Project Folder
echo.
echo   [6] Exit
echo.
echo  ============================================
echo.
set /p choice="  Select an option (1-6): "

if "%choice%"=="1" goto start_web
if "%choice%"=="2" goto build_desktop
if "%choice%"=="3" goto install_deps
if "%choice%"=="4" goto crisis
if "%choice%"=="5" goto open_folder
if "%choice%"=="6" goto end

echo  Invalid option. Please try again.
timeout /t 2 >nul
goto menu

:start_web
cls
echo.
echo  [INFO] Starting HeartMatch...
echo.
echo  Frontend: http://localhost:5173
echo  Backend:  http://localhost:3001
echo.
start "" http://localhost:5173
call npm run dev
goto menu

:build_desktop
cls
echo.
echo  [INFO] Building HeartMatch Desktop App...
echo  This requires Rust to be installed.
echo.
call npm run tauri:build
echo.
echo  Build complete! Check src-tauri/target/release
pause
goto menu

:install_deps
cls
echo.
echo  [INFO] Installing dependencies...
echo.
call npm install
echo.
echo  [SUCCESS] Dependencies installed!
pause
goto menu

:crisis
cls
echo.
echo  ============================================
echo        CRISIS RESOURCES - HELP IS AVAILABLE
echo  ============================================
echo.
echo   If you're in immediate danger, call 911
echo.
echo  --------------------------------------------
echo.
echo   988 Suicide ^& Crisis Lifeline
echo   Call or text: 988
echo   Available 24/7
echo.
echo  --------------------------------------------
echo.
echo   National Foster Care Youth Hotline
echo   Call: 1-800-344-6000
echo   24/7 support specifically for foster youth
echo.
echo  --------------------------------------------
echo.
echo   Crisis Text Line
echo   Text HOME to 741741
echo   Free 24/7 text support
echo.
echo  --------------------------------------------
echo.
echo   National Runaway Safeline
echo   Call: 1-800-786-2929
echo.
echo  --------------------------------------------
echo.
echo   Covenant House (Youth Shelter)
echo   Call: 1-800-388-3888
echo.
echo  ============================================
echo.
echo   You are not a burden. Your life matters.
echo   These feelings can get better with support.
echo.
echo  ============================================
echo.
pause
goto menu

:open_folder
explorer .
goto menu

:end
echo.
echo  Thank you for using HeartMatch.
echo  Remember: You matter. Your needs matter.
echo.
timeout /t 3 >nul
exit
