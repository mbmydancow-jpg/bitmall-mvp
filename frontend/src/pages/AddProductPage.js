import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import './AddProductPage.css';

function AddProductPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('image', image);

    try {
      // Token header will be injected by interceptor in api.js
      await api.post('/api/products', formData);
      alert('Product added successfully!');
      navigate('/'); // Redirect to home page after adding
    } catch (err) {
      console.error('Error adding product:', err.response ? err.response.data : err.message);
      alert('Failed to add product. You might need to be logged in.');
    }
  };

  return (
    <div className="add-product-container">
      <h1>Add a New Product</h1>
      <form onSubmit={handleSubmit} className="add-product-form">
        <div className="form-group">
          <label>Product Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Product Image</label>
          <input 
            type="file" 
            onChange={(e) => setImage(e.target.files[0])} 
            required 
          />
        </div>
        <button type="submit" className="submit-btn">Add Product</button>
      </form>
    </div>
  );
}

export default AddProductPage;
