@echo off
echo ========================================
echo Starting Alopecia Detection System...
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd backend && venv\Scripts\activate && uvicorn server:app --reload --host 0.0.0.0 --port 8001"

echo Starting Frontend Server...
start cmd /k "cd frontend && yarn start"

echo.
echo Both servers are starting in new windows!
echo - Frontend will open at http://localhost:3000
echo - Backend API will be at http://localhost:8001/docs
echo.
echo Keep the new windows open to keep the servers running.
echo To stop, just close those new command prompt windows.
pause
