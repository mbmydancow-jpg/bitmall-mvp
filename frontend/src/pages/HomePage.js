import React, { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import { PromoTicker, TestimonialTicker, MarketTicker } from '../components/Ticker';
import { isLoggedIn } from '../auth';
import './HomePage.css';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const productRes = await api.get('/api/products');
      setProducts(productRes.data);

      if (isLoggedIn()) {
        try {
          const balanceRes = await api.get('/api/wallet');
          setBalance(balanceRes.data.balanceDisplay);
        } catch (err) {
          console.error('Error fetching balance:', err);
        }
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    }
    setLoading(false);
  };

  return (
    <div className="homepage">
      {/* Tickers */}
      <PromoTicker />
      <TestimonialTicker />
      <MarketTicker />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Gerbang Anda menuju dunia kripto global.</h1>
          <p className="hero-subtitle">Trading kripto aman, cepat, dan transparan. Bergabunglah dengan jutaan pengguna di seluruh dunia.</p>
        </div>
      </section>

      {/* Dashboard Section */}
      {isLoggedIn() && (
        <section className="dashboard-section">
          <div className="dashboard-grid">
            {/* User Profile Card */}
            <div className="profile-card card">
              <img 
                src="https://placehold.co/100x100/FFD700/000?text=U" 
                alt="Profile" 
                className="profile-avatar"
              />
              <h2 className="profile-name">Nama Pengguna</h2>
              <span className="profile-id">ID: user_12345</span>
              <div className="profile-badge">
                Trader Profesional
              </div>
            </div>

            {/* Wallet Balance Card */}
            <div className="wallet-card card">
              <div className="wallet-header">
                <h2>Saldo Dompet</h2>
                <span className="wallet-total">~ ${(balance * 1).toFixed(2)} USD</span>
              </div>
              <div className="balance-list">
                <div className="balance-item">
                  <div className="balance-info">
                    <i className="fab fa-bitcoin gold-text"></i>
                    <span>BTC</span>
                  </div>
                  <span className="balance-amount">0.875 BTC</span>
                </div>
                <div className="balance-item">
                  <div className="balance-info">
                    <i className="fab fa-ethereum text-gray-400"></i>
                    <span>ETH</span>
                  </div>
                  <span className="balance-amount">15.2 ETH</span>
                </div>
                <div className="balance-item">
                  <div className="balance-info">
                    <i className="fas fa-dollar-sign text-green-500"></i>
                    <span>USDT</span>
                  </div>
                  <span className="balance-amount">{balance.toFixed(2)} USDT</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="products-section">
        <h2 className="section-title">Featured Products</h2>
        {loading ? (
          <div className="loading-state">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading products...</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.length > 0 ? (
              products.map(product => (
                <ProductCard 
                  key={product._id} 
                  product={product} 
                  onPurchaseSuccess={fetchData}
                />
              ))
            ) : (
              <div className="no-products">
                <i className="fas fa-box-open"></i>
                <p>No products found.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2 className="cta-title">Trading Kripto Tanpa Batas, Kapan Saja di Mana Saja</h2>
        <p className="cta-subtitle">Gabung dengan jutaan pengguna global dan nikmati pengalaman trading cepat, aman, dan transparan.</p>
        <div className="cta-features">
          <div className="feature-item">
            <i className="fas fa-chart-bar gold-text"></i>
            <span>Real-time Market</span>
          </div>
          <div className="feature-item">
            <i className="fas fa-shield-alt gold-text"></i>
            <span>Aman & Terpercaya</span>
          </div>
          <div className="feature-item">
            <i className="fas fa-users gold-text"></i>
            <span>Cocok untuk Pemula & Pro</span>
          </div>
          <div className="feature-item">
            <i className="fas fa-globe gold-text"></i>
            <span>Akses Global 24/7</span>
          </div>
        </div>
        <button className="btn-gold cta-button">
          Mulai Trading Sekarang
        </button>
      </section>
    </div>
  );
}

export default HomePage;
