# 🚀 BITMALL - Crypto Trading Platform MVP

![BITMALL Logo](https://placehold.co/800x200/FFD700/000000?text=BITMALL+-+Your+Gateway+to+Global+Crypto)

**BITMALL** adalah platform trading cryptocurrency modern dengan desain gelap-emas yang elegan, dilengkapi sistem USDT palsu untuk demo dan pengalaman trading yang realistis.

## ✨ Fitur Utama

### 🎨 **UI/UX Modern**
- **Tema Gelap-Emas**: Desain premium dengan aksen emas (#FFD700)
- **Animasi Ticker**: Real-time market data dan testimonial bergerak
- **Responsive Design**: Optimal di desktop dan mobile
- **Blur Effects**: Background blur untuk estetika modern
- **Smooth Animations**: Hover effects dan transitions yang halus

### 💰 **Sistem USDT Palsu**
- **Demo Faucet**: +100 USDT gratis untuk testing
- **Transfer System**: Kirim USDT ke user lain via email
- **Real-time Balance**: Update saldo otomatis di seluruh aplikasi
- **Transaction History**: Tracking lengkap semua transaksi
- **6 Decimals**: Sistem microUSDT seperti USDT asli

### 🛒 **E-commerce Integration**
- **Product Management**: Tambah, edit, dan kelola produk
- **USDT Checkout**: Beli produk menggunakan saldo USDT
- **Image Upload**: Upload gambar produk dengan Multer
- **Inventory System**: Validasi stok dan harga

### 🔐 **Authentication & Security**
- **JWT Authentication**: Secure token-based auth
- **Protected Routes**: Private pages untuk user login
- **Auto Interceptor**: Token otomatis di semua API calls
- **Password Hashing**: bcryptjs untuk keamanan password

## 🛠️ Tech Stack

### **Frontend**
- **React 18**: Modern React dengan Hooks
- **React Router**: Client-side routing
- **Axios**: HTTP client dengan interceptors
- **CSS3**: Custom styling dengan animations
- **Font Awesome**: Icon library
- **Google Fonts**: Montserrat typography

### **Backend**
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM untuk MongoDB
- **JWT**: JSON Web Tokens
- **Multer**: File upload middleware
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

## 📁 Struktur Proyek

```
bitmall-mvp/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema
│   │   ├── Product.js       # Product schema
│   │   ├── Wallet.js        # USDT wallet schema
│   │   └── Transaction.js   # Transaction history
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── products.js      # Product CRUD
│   │   ├── wallet.js        # USDT wallet operations
│   │   └── purchase.js      # Purchase with USDT
│   ├── middleware/
│   │   └── auth.js          # JWT middleware
│   ├── uploads/             # Product images
│   ├── .env                 # Environment variables
│   └── server.js            # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js    # Navigation with USDT balance
│   │   │   ├── ProductCard.js # Product card with buy button
│   │   │   └── Ticker.js    # Animated tickers
│   │   ├── pages/
│   │   │   ├── HomePage.js  # Main landing page
│   │   │   ├── WalletPage.js # USDT wallet management
│   │   │   ├── LoginPage.js # User authentication
│   │   │   └── RegisterPage.js # User registration
│   │   ├── api.js           # Axios configuration
│   │   ├── auth.js          # Auth utilities
│   │   └── PrivateRoute.js  # Protected route component
│   └── public/
└── DEPLOYMENT.md            # Deployment guide
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB Atlas account
- Git

### Installation

1. **Clone Repository**
```bash
git clone <your-repo-url>
cd bitmall-mvp
```

2. **Backend Setup**
```bash
cd backend
npm install
```

3. **Environment Variables**
Create `backend/.env`:
```env
MONGO_URI=mongodb+srv://bitmall2025:han909090@cluster0.atdto0j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=rahasia_anda
PORT=5000
```

4. **Frontend Setup**
```bash
cd ../frontend
npm install
```

5. **Start Development**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

6. **Access Application**
- Frontend: `http://localhost:3000` (atau port yang tersedia)
- Backend API: `http://localhost:5000`

## 📱 User Flow

### 1. **Registration & Login**
- Register dengan username, email, password
- Login untuk mengakses fitur premium
- JWT token disimpan di localStorage

### 2. **USDT Wallet**
- Akses wallet via saldo di Navbar
- Gunakan faucet untuk mendapat 100 USDT gratis
- Transfer USDT ke user lain
- Lihat riwayat transaksi lengkap

### 3. **Product Management**
- Tambah produk baru (login required)
- Upload gambar produk
- Set nama, deskripsi, dan harga

### 4. **Shopping Experience**
- Browse produk di homepage
- Klik "Buy with USDT" untuk membeli
- Saldo USDT otomatis terpotong
- Transaksi tercatat di wallet history

## 🎯 API Endpoints

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### **Products**
- `GET /api/products` - Get all products
- `POST /api/products` - Add new product (auth required)
- `GET /api/products/:id` - Get product by ID

### **Wallet**
- `GET /api/wallet` - Get user balance
- `GET /api/wallet/txs` - Get transaction history
- `POST /api/wallet/faucet` - Demo faucet (+100 USDT)
- `POST /api/wallet/transfer` - Transfer USDT to another user

### **Purchase**
- `POST /api/purchase` - Buy product with USDT

## 🎨 Design System

### **Colors**
- **Primary Gold**: `#FFD700`
- **Background**: `#000000`
- **Text**: `#FFFFFF`
- **Gray**: `#9CA3AF`
- **Success**: `#10B981`
- **Error**: `#EF4444`

### **Typography**
- **Font Family**: Montserrat
- **Weights**: 400, 500, 600, 700

### **Components**
- **Cards**: Blur background dengan gold border
- **Buttons**: Gold background dengan hover effects
- **Forms**: Dark theme dengan gold focus states
- **Animations**: Smooth transitions dan transforms

## 🚀 Deployment

Lihat panduan lengkap di [DEPLOYMENT.md](./DEPLOYMENT.md)

### **Quick Deploy**
1. **Backend**: Deploy ke Render/Railway
2. **Frontend**: Build dan deploy ke Netlify/Vercel
3. **Database**: MongoDB Atlas (sudah configured)

## 🧪 Testing

### **Manual Testing Flow**
1. Register → Login
2. Use Faucet → Get 100 USDT
3. Add Product → Upload image
4. Buy Product → USDT deducted
5. Check Wallet → Transaction recorded

### **Test Accounts**
- Email: `test@example.com`
- Password: `password123`

## 🔧 Development

### **Adding New Features**
1. **Backend**: Add routes di `backend/routes/`
2. **Frontend**: Add pages di `frontend/src/pages/`
3. **Database**: Add models di `backend/models/`

### **Styling Guidelines**
- Use BITMALL theme colors
- Maintain dark-gold aesthetic
- Add hover animations
- Ensure mobile responsiveness

## 📄 License

MIT License - Feel free to use for personal and commercial projects.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

For support and questions:
- Create GitHub issue
- Email: support@bitmall.com

---

**Made with ❤️ for the crypto community**

![BITMALL Footer](https://placehold.co/800x100/000000/FFD700?text=BITMALL+-+Your+Gateway+to+Global+Crypto)
