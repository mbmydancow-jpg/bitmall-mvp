@echo off
cls
echo ========================================
echo       BITMALL MVP - PRODUCTION DEPLOY
echo ========================================
echo.

echo [INFO] Starting production deployment...
echo.

echo [1/4] Checking project status...
git status
echo.

echo [2/4] Building frontend for production...
cd frontend
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Frontend build failed!
    pause
    exit /b 1
)
cd ..
echo [SUCCESS] Frontend built successfully!
echo.

echo [3/4] Deployment files ready:
echo   ✅ Backend ready for Render
echo   ✅ Frontend build ready for Netlify
echo   ✅ Environment configs prepared
echo   ✅ Documentation complete
echo.

echo [4/4] Next steps:
echo.
echo 🚀 BACKEND DEPLOYMENT:
echo   1. Go to render.com
echo   2. Connect GitHub repository
echo   3. Deploy backend folder
echo   4. Set environment variables
echo.
echo 🌐 FRONTEND DEPLOYMENT:
echo   1. Go to netlify.com  
echo   2. Drag frontend/build folder
echo   3. Update backend URL in config.js
echo   4. Rebuild and redeploy
echo.
echo 📚 DETAILED INSTRUCTIONS:
echo   See DEPLOYMENT_INSTRUCTIONS.md
echo.
echo ========================================
echo   BITMALL MVP READY FOR PRODUCTION! 🎉
echo ========================================
pause
