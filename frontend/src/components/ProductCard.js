import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { isLoggedIn } from '../auth';
import api from '../api';
import './ProductCard.css';

const ProductCard = ({ product, onPurchaseSuccess }) => {
  const [purchasing, setPurchasing] = useState(false);
  
  // Fallback for image if it doesn't exist
  const imageUrl = product.image ? `http://localhost:5000${product.image}` : 'https://via.placeholder.com/150';

  const handlePurchase = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn()) {
      alert('Please login to purchase products');
      return;
    }

    setPurchasing(true);
    try {
      const res = await api.post('/api/purchase', {
        productId: product._id,
        quantity: 1
      });

      alert(`Purchase successful! ${res.data.product.name} bought for $${res.data.product.price} USDT. Remaining balance: ${res.data.remainingBalance.toFixed(2)} USDT`);
      
      if (onPurchaseSuccess) {
        onPurchaseSuccess();
      }
    } catch (err) {
      console.error('Purchase error:', err);
      if (err.response) {
        alert('Purchase failed: ' + (err.response.data.msg || 'Unknown error'));
      } else {
        alert('Purchase failed. Could not connect to server.');
      }
    }
    setPurchasing(false);
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`}>
        <img src={imageUrl} alt={product.name} className="product-image" />
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">{product.price}</p>
        </div>
      </Link>
      
      {isLoggedIn() && (
        <button 
          onClick={handlePurchase}
          disabled={purchasing}
          className="add-to-cart-btn"
        >
          {purchasing ? (
            <>
              <i className="fas fa-spinner fa-spin mr-2"></i>
              Processing...
            </>
          ) : (
            <>
              <i className="fas fa-shopping-cart mr-2"></i>
              Buy with USDT
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default ProductCard;
