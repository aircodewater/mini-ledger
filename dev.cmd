@echo off
cd /d "%~dp0"
where npm >nul 2>&1
if errorlevel 1 set "PATH=%ProgramFiles%\nodejs;%PATH%"
echo Starting Vite...
call npm run dev
if errorlevel 1 pause
