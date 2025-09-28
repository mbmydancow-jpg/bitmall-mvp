import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, logout } from '../auth';
import api from '../api';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    if (isLoggedIn()) {
      fetchBalance();
    }
  }, []);

  const fetchBalance = async () => {
    try {
      const res = await api.get('/api/wallet');
      setBalance(res.data.balanceDisplay);
    } catch (err) {
      console.error('Error fetching balance:', err);
    }
  };

  const handleLogout = () => {
    logout();
    setBalance(0);
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            BITMALL
          </Link>
          <nav className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-links">Market</Link>
            </li>
            <li className="nav-item">
              <Link to="/trading" className="nav-links">Trading</Link>
            </li>
            <li className="nav-item">
              <Link to="/add-product" className="nav-links">Add Product</Link>
            </li>
          </nav>
        </div>
        
        <div className="navbar-right">
          {/* Language Selector */}
          <div className="language-dropdown">
            <button className="navbar-icon">
              <i className="fas fa-globe"></i>
            </button>
            <div className="dropdown-menu">
              <a href="#" className="dropdown-item">🇬🇧 English</a>
              <a href="#" className="dropdown-item">🇨🇳 中文</a>
              <a href="#" className="dropdown-item">🇪🇸 Español</a>
              <a href="#" className="dropdown-item">🇫🇷 Français</a>
              <a href="#" className="dropdown-item">🇩🇪 Deutsch</a>
              <a href="#" className="dropdown-item">🇸🇦 العربية</a>
            </div>
          </div>

          {/* Notifications */}
          <button className="navbar-icon">
            <i className="fas fa-bell"></i>
            <span className="notification-dot"></span>
          </button>
          <button className="navbar-icon">
            <i className="fas fa-envelope"></i>
            <span className="notification-dot"></span>
          </button>

          {isLoggedIn() ? (
            <>
              {/* USDT Balance */}
              <Link to="/wallet" className="navbar-balance">
                <i className="fas fa-dollar-sign"></i> {balance.toFixed(2)} USDT
              </Link>
              
              {/* User Avatar & Menu */}
              <div className="language-dropdown">
                <img 
                  src="https://placehold.co/40x40/FFD700/000?text=U" 
                  alt="Avatar" 
                  className="navbar-avatar"
                />
                <div className="dropdown-menu">
                  <Link to="/wallet" className="dropdown-item">
                    <i className="fas fa-wallet"></i> Wallet
                  </Link>
                  <Link to="/profile" className="dropdown-item">
                    <i className="fas fa-user"></i> Profile
                  </Link>
                  <button onClick={handleLogout} className="dropdown-item" style={{background:'transparent', border:'none', width:'100%', textAlign:'left'}}>
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-links">Login</Link>
              <Link to="/register" className="nav-links">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
