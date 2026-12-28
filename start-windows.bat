@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 24 from nodejs.org and run this file again.
  pause
  exit /b 1
)
if not defined PORT set PORT=3000
echo Open http://127.0.0.1:%PORT% in your browser. Keep this window open.
node server.mjs
pause
