import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(items);
  }, []);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const handleCheckout = () => {
    // Di sini Anda dapat menambahkan logika untuk memproses pembayaran
    // atau mengirim data pesanan ke backend. Untuk MVP, kita hanya akan
    // membersihkan keranjang dan memberikan pesan sukses.

    localStorage.removeItem('cart');
    alert('Pesanan Anda berhasil diproses!');
    navigate('/'); // Navigasi kembali ke halaman utama
  };

  if (cartItems.length === 0) {
    return <div className="checkout-container">Keranjang Anda kosong. Silakan tambahkan produk terlebih dahulu.</div>;
  }

  return (
    <div className="checkout-container">
      <h2>Ringkasan Pesanan</h2>
      <div className="order-summary">
        {cartItems.map(item => (
          <div key={item._id} className="summary-item">
            <h4>{item.name}</h4>
            <p>Jumlah: {item.quantity}</p>
            <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <hr />
      <h3>Total yang Harus Dibayar: ${calculateTotal()}</h3>
      <button onClick={handleCheckout}>Bayar Sekarang</button>
    </div>
  );
};

export default CheckoutPage;