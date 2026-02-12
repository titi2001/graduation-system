@echo off
echo ================================================
echo   Graduation - Starting Application
echo ================================================
echo.

REM Check if Java is installed
where java >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed. Please install Java 17 or higher.
    pause
    exit /b 1
)

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed. Please install Node.js 16 or higher.
    pause
    exit /b 1
)

echo Java and Node.js found!
echo.

REM Start backend in new window
echo Starting Spring Boot backend...
start "FastTrack Backend" cmd /k "mvn spring-boot:run"

REM Wait for backend to start
echo Waiting for backend to start (15 seconds)...
timeout /t 15 /nobreak >nul

REM Start frontend in new window
echo.
echo Starting React frontend...
cd frontend

REM Install dependencies if needed
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

start "FastTrack Frontend" cmd /k "npm start"

echo.
echo ================================================
echo   Application Started Successfully!
echo ================================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:3000
pause
