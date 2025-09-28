# 🚀 BITMALL Quick Start Guide

## 5-Minute Setup

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd bitmall-mvp
npm run install-all
```

### 2. Environment Setup
Create `backend/.env`:
```env
MONGO_URI=mongodb+srv://bitmall2025:han909090@cluster0.atdto0j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=rahasia_anda
PORT=5000
```

### 3. Start Development
```bash
npm run dev
```

### 4. Access Application
- Frontend: `http://localhost:3000` (or available port)
- Backend: `http://localhost:5000`

## 🧪 Quick Test

### Test User Account
1. Register: `test@example.com` / `password123`
2. Login and get 100 USDT from faucet
3. Add a product and buy it with USDT

## 🚀 Quick Deploy

### Backend (Render)
1. Connect GitHub to Render
2. Set environment variables
3. Deploy automatically

### Frontend (Netlify)
1. Update backend URL in `frontend/src/config.js`
2. Run `npm run build` in frontend
3. Drag build folder to Netlify

## 📱 Features Overview

- ✅ **Dark-Gold Theme** - Premium crypto trading UI
- ✅ **USDT Wallet** - Demo faucet, transfer, purchase
- ✅ **Authentication** - JWT-based secure login
- ✅ **E-commerce** - Product management with USDT
- ✅ **Responsive** - Mobile-friendly design
- ✅ **Real-time** - Live balance updates

## 🔧 Development Commands

```bash
# Install all dependencies
npm run install-all

# Start development servers
npm run dev

# Start backend only
npm run server

# Start frontend only  
npm run client

# Build for production
npm run build
```

## 📞 Need Help?

- Check `README.md` for detailed documentation
- See `TESTING.md` for testing guidelines
- Review `DEPLOYMENT.md` for production setup

**Your BITMALL app will be running in under 5 minutes!** 🎉
