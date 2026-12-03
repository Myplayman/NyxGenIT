@echo off
title NyxGen IT website (dev server)
cd /d "%~dp0"

echo.
echo  NyxGen IT website - local preview
echo  ---------------------------------
echo  Backend (API, database, CMS) is NOT started by this script - only the website.
echo.

where pnpm >nul 2>nul
if errorlevel 1 (
  echo pnpm not found - enabling it through Node's corepack...
  call corepack enable
)

rem Stop an older preview still running on port 5173 (restarts cleanly).
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }; Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { $_.CommandLine -match 'nyxgenit-website|vite' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"
timeout /t 2 /nobreak >nul

echo Installing / updating packages (first run can take a few minutes)...
call pnpm install
if errorlevel 1 (
  echo.
  echo  Package install failed. Make sure Node.js 22+ is installed: https://nodejs.org
  pause
  exit /b 1
)

set PORT=5173
set BASE_PATH=/

rem Open the browser a few seconds after the server starts.
start "" cmd /c "timeout /t 7 /nobreak >nul & start http://localhost:5173"

echo.
echo  Starting the website at http://localhost:5173  (close this window to stop it)
echo.
call pnpm --filter @workspace/nyxgenit-website run dev
pause
