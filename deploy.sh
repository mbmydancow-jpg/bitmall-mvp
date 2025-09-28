#!/bin/bash

echo "========================================"
echo "   BITMALL MVP DEPLOYMENT SCRIPT"
echo "========================================"
echo

echo "[1/3] Installing dependencies..."
cd backend
npm install
cd ../frontend
npm install
cd ..

echo
echo "[2/3] Building frontend for production..."
cd frontend
npm run build
cd ..

echo
echo "[3/3] Deployment ready!"
echo
echo "✅ Backend ready for Render deployment"
echo "✅ Frontend build ready for Netlify"
echo
echo "Next steps:"
echo "1. Deploy backend to Render (see DEPLOY_NOW.md)"
echo "2. Update frontend config with backend URL"
echo "3. Rebuild frontend: cd frontend && npm run build"
echo "4. Deploy frontend build folder to Netlify"
echo
echo "🚀 BITMALL MVP ready for production!"
