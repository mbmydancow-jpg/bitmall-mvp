# 🧪 BITMALL Testing Guide

## Manual Testing Checklist

### 🔐 Authentication Flow

#### ✅ User Registration
1. Navigate to `/register`
2. Fill form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Register"
4. **Expected**: Success alert → redirect to `/login`

#### ✅ User Login
1. Navigate to `/login`
2. Enter credentials:
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Login"
4. **Expected**: Success alert → redirect to `/` → USDT balance shows in navbar

### 💰 USDT Wallet System

#### ✅ Wallet Access
1. Click USDT balance in navbar
2. **Expected**: Navigate to `/wallet` page

#### ✅ Demo Faucet
1. In wallet page, click "Demo Faucet (+100 USDT)"
2. **Expected**: 
   - Success alert
   - Balance updates to 100.00 USDT
   - Transaction appears in history

#### ✅ USDT Transfer
1. In wallet page, fill transfer form:
   - Email: `nonexistent@example.com`
   - Amount: `10`
2. Click "Kirim Transfer"
3. **Expected**: Error alert "Recipient not found"

### 🛒 Product Management

#### ✅ Add Product
1. Click "Add Product" in navbar
2. Fill form:
   - Name: `iPhone 15 Pro`
   - Description: `Latest iPhone`
   - Price: `25`
   - Upload image (optional)
3. Click "Add Product"
4. **Expected**: Success alert → redirect to home → product appears

#### ✅ Purchase Product
1. In homepage, find the product
2. Click "Buy with USDT"
3. **Expected**: 
   - Success alert with purchase details
   - USDT balance decreases by product price
   - Transaction recorded in wallet history

### 🎨 UI/UX Testing

#### ✅ Visual Elements
- [ ] Dark theme with gold accents
- [ ] Ticker animations running smoothly
- [ ] Card hover effects working
- [ ] Button animations and transitions
- [ ] Responsive design on mobile

#### ✅ Navigation
- [ ] All navbar links functional
- [ ] Dropdown menus working
- [ ] Protected routes redirect to login
- [ ] Logout functionality works

### 🔒 Security Testing

#### ✅ Protected Routes
1. Logout from application
2. Try to access `/wallet` directly
3. **Expected**: Redirect to `/login`

#### ✅ Insufficient Balance
1. Ensure balance is less than product price
2. Try to purchase expensive product
3. **Expected**: Error alert "Insufficient USDT balance"

### 📱 Cross-Browser Testing

#### ✅ Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

#### ✅ Mobile Responsiveness
- [ ] iPhone (Safari)
- [ ] Android (Chrome)
- [ ] Tablet view
- [ ] Desktop view

### 🚀 Performance Testing

#### ✅ Load Times
- [ ] Homepage loads < 3 seconds
- [ ] API responses < 1 second
- [ ] Image uploads work properly
- [ ] No console errors

#### ✅ Memory Usage
- [ ] No memory leaks
- [ ] Smooth animations
- [ ] Efficient re-renders

## Automated Testing (Future)

### Unit Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

### Integration Tests
- API endpoint testing
- Database operations
- Authentication flow

### E2E Tests
- Complete user journey
- Cross-browser automation
- Mobile testing

## Bug Reporting Template

```markdown
**Bug Title**: Brief description

**Steps to Reproduce**:
1. Step one
2. Step two
3. Step three

**Expected Result**: What should happen

**Actual Result**: What actually happened

**Environment**:
- Browser: Chrome 120
- OS: Windows 11
- Screen: 1920x1080

**Screenshots**: Attach if applicable
```

## Performance Benchmarks

### Target Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

### API Response Times
- **GET /api/products**: < 500ms
- **POST /api/auth/login**: < 300ms
- **GET /api/wallet**: < 200ms
- **POST /api/purchase**: < 800ms

## Test Data

### Sample Users
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

### Sample Products
```json
{
  "name": "iPhone 15 Pro",
  "description": "Latest iPhone with amazing features",
  "price": 25
}
```

## Testing Environment Setup

### Local Testing
1. Ensure backend running on `http://localhost:5000`
2. Ensure frontend running on `http://localhost:3003`
3. MongoDB Atlas connected
4. All environment variables set

### Staging Testing
1. Deploy to staging environment
2. Test with production-like data
3. Verify all integrations work
4. Performance testing under load

---

**Testing Status**: ✅ Ready for Production

Last Updated: 2025-09-28
