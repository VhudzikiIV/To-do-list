@echo off
echo Starting Todo Application...
echo.
echo Starting Backend Server (Port 5000)...
cd backend
start "Backend" node server.js
timeout /t 3 >nul
echo.
echo Starting Frontend (Port 3000)...
cd ..\frontend
start "Frontend" npm start
echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Wait for both to fully load, then open: http://localhost:3000
echo.
pause