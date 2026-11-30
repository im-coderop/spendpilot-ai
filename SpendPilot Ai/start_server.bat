@echo off
title SpendPilot AI - Server
echo ========================================================
echo        Starting SpendPilot AI FastAPI Backend Server
echo ========================================================
echo.
cd /d "%~dp0"
echo Checking environment...
python -c "import uvicorn, fastapi; print('Dependencies OK')" 2>NUL
if errorlevel 1 (
    echo [ERROR] Python or FastAPI/Uvicorn not found in PATH!
    echo Please ensure Python and required packages are installed.
    pause
    exit /b 1
)

echo.
echo Starting FastAPI server at: http://127.0.0.1:8000
echo Open http://127.0.0.1:8000/dashboard.html in your browser.
echo.
echo Press Ctrl+C to stop the server.
echo ========================================================
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
pause
