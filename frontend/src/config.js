// BITMALL Configuration
const config = {
  // API Configuration
  API_BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://your-backend-url.onrender.com'  // Replace with your actual backend URL
    : 'http://localhost:5000',
  
  // App Configuration
  APP_NAME: 'BITMALL',
  APP_VERSION: '1.0.0',
  
  // USDT Configuration
  USDT_DECIMALS: 6,
  FAUCET_AMOUNT: 100,
  
  // UI Configuration
  THEME: {
    PRIMARY_COLOR: '#FFD700',
    BACKGROUND_COLOR: '#000000',
    TEXT_COLOR: '#FFFFFF',
    GRAY_COLOR: '#9CA3AF',
    SUCCESS_COLOR: '#10B981',
    ERROR_COLOR: '#EF4444'
  },
  
  // Animation Configuration
  TICKER_SPEED: 30, // seconds for full cycle
  ANIMATION_DURATION: 300, // milliseconds
  
  // Pagination
  PRODUCTS_PER_PAGE: 12,
  TRANSACTIONS_PER_PAGE: 50,
  
  // File Upload
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_FILE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  
  // Local Storage Keys
  STORAGE_KEYS: {
    TOKEN: 'token',
    USER: 'user',
    THEME: 'theme'
  }
};

export default config;
