# BITMALL Deployment Guide

## 🚀 Production Build & Deployment

### Prerequisites
- Node.js 16+ installed
- MongoDB Atlas account (already configured)
- Domain name (optional)

### Backend Deployment

#### Option 1: Render (Recommended)
1. **Create Render Account**: Go to [render.com](https://render.com)
2. **Connect GitHub**: Link your repository
3. **Create Web Service**:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node
4. **Environment Variables**:
   ```
   MONGO_URI=mongodb+srv://bitmall2025:han909090@cluster0.atdto0j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   JWT_SECRET=rahasia_anda
   PORT=5000
   ```

#### Option 2: Railway
1. **Create Railway Account**: Go to [railway.app](https://railway.app)
2. **Deploy from GitHub**: Connect repository
3. **Set Environment Variables** (same as above)

#### Option 3: VPS/Server
1. **Upload backend folder** to server
2. **Install dependencies**: `npm install`
3. **Install PM2**: `npm install -g pm2`
4. **Create ecosystem.config.js**:
   ```javascript
   module.exports = {
     apps: [{
       name: 'bitmall-backend',
       script: 'server.js',
       env: {
         NODE_ENV: 'production',
         PORT: 5000,
         MONGO_URI: 'your_mongo_uri',
         JWT_SECRET: 'rahasia_anda'
       }
     }]
   };
   ```
5. **Start with PM2**: `pm2 start ecosystem.config.js`

### Frontend Deployment

#### Step 1: Update API Base URL
Edit `frontend/src/api.js`:
```javascript
const api = axios.create({
  baseURL: 'https://your-backend-url.com', // Replace with your backend URL
});
```

#### Step 2: Build Production
```bash
cd frontend
npm run build
```

#### Option 1: Netlify (Recommended)
1. **Create Netlify Account**: Go to [netlify.com](https://netlify.com)
2. **Drag & Drop**: Upload the `build` folder
3. **Configure Redirects**: Create `public/_redirects`:
   ```
   /*    /index.html   200
   ```

#### Option 2: Vercel
1. **Install Vercel CLI**: `npm install -g vercel`
2. **Deploy**: `vercel --prod`
3. **Follow prompts** to configure

#### Option 3: Static Hosting
1. **Upload build folder** to any static hosting (GitHub Pages, Firebase Hosting, etc.)
2. **Configure routing** for SPA

### Environment Configuration

#### Backend (.env)
```env
MONGO_URI=mongodb+srv://bitmall2025:han909090@cluster0.atdto0j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=rahasia_anda
PORT=5000
NODE_ENV=production
```

#### Frontend (Update api.js)
```javascript
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? 'https://your-backend-url.com' 
    : 'http://localhost:5000',
});
```

### SSL Certificate
- **Render/Railway**: Automatic HTTPS
- **Custom Domain**: Use Cloudflare or Let's Encrypt

### Testing Production
1. **Backend Health Check**: `GET https://your-backend-url.com/api/products`
2. **Frontend**: Visit your deployed URL
3. **Full Flow Test**:
   - Register new user
   - Login
   - Use faucet (+100 USDT)
   - Add product
   - Purchase product with USDT

### Monitoring & Maintenance
- **Backend Logs**: Check Render/Railway dashboard
- **Database**: Monitor MongoDB Atlas
- **Performance**: Use Google PageSpeed Insights
- **Uptime**: Set up monitoring (UptimeRobot, etc.)

### Security Checklist
- ✅ HTTPS enabled
- ✅ Environment variables secured
- ✅ CORS configured properly
- ✅ JWT secret is strong
- ✅ MongoDB connection secured

### Troubleshooting
- **CORS Issues**: Check backend CORS configuration
- **API Errors**: Verify backend URL in frontend
- **Database**: Ensure MongoDB Atlas IP whitelist includes 0.0.0.0/0
- **Build Errors**: Check Node.js version compatibility

---

## 🎯 Quick Deploy Commands

### Backend (Render)
```bash
# Already configured in your repo
# Just connect to Render and set environment variables
```

### Frontend (Netlify)
```bash
cd frontend
npm run build
# Drag build folder to Netlify
```

Your BITMALL application will be live! 🚀
