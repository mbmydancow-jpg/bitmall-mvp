import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [data, setData] = useState({ users: [], products: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ... (fungsi fetchAdminData yang sudah ada)
  }, []);

  const handleDeleteProduct = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'x-auth-token': token
        }
      };

      await axios.delete(`http://localhost:5000/api/products/${productId}`, config);

      // Perbarui state setelah penghapusan berhasil
      setData(prevData => ({
        ...prevData,
        products: prevData.products.filter(product => product._id !== productId)
      }));
      alert('Produk berhasil dihapus.');
    } catch (err) {
      console.error(err);
      alert('Gagal menghapus produk. Pastikan Anda sudah login.');
    }
  };

  if (loading) {
    return <div>Loading admin data...</div>;
  }

  return (
    <div className="admin-dashboard-container">
      <h2>Panel Admin</h2>
      
      {/* ... (daftar pengguna) */}

      <div className="admin-section">
        <h3>Produk</h3>
        <ul>
          {data.products.map(product => (
            <li key={product._id}>
              {product.name} - ${product.price} (Penjual: {product.seller.username})
              <button onClick={() => handleDeleteProduct(product._id)}>Hapus</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;