@echo off
REM Connect Platform - Windows Setup Script
REM Run this to install dependencies for both frontend and backend

echo 🚀 Setting up Connect Platform...

REM Frontend Setup
echo.
echo 📦 Installing Frontend Dependencies...
cd frontend
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Frontend setup failed
    exit /b 1
)
echo ✅ Frontend setup complete!

REM Backend Setup
cd ..\backend
echo.
echo 📦 Installing Backend Dependencies...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Backend setup failed
    exit /b 1
)
echo ✅ Backend setup complete!

echo.
echo ✨ Setup complete! You can now run:
echo   - Frontend: cd frontend ^&^& npm run dev
echo   - Backend: cd backend ^&^& npm run dev
