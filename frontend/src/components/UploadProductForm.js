import React, { useState } from 'react';
import axios from 'axios';

const UploadProductForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: null
  });

  const { name, description, price, image } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const onFileChange = e => setFormData({ ...formData, image: e.target.files[0] });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token'); 
      if (!token) {
        alert('Anda harus login terlebih dahulu.');
        return;
      }

      // Gunakan FormData untuk mengirim file
      const data = new FormData();
      data.append('name', name);
      data.append('description', description);
      data.append('price', price);
      if (image) {
        data.append('image', image);
      }

      // Konfigurasi header untuk multipart/form-data
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-auth-token': token
        }
      };

      const res = await axios.post('http://localhost:5000/api/products', data, config);
      
      console.log('Produk berhasil diunggah:', res.data);
      alert('Produk berhasil diunggah!');

    } catch (err) {
      console.error(err.response.data);
      alert('Gagal mengunggah produk. Pastikan Anda sudah login.');
    }
  };

  return (
    <div className="upload-form-container">
      <h2>Unggah Produk Baru</h2>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Nama Produk"
          name="name"
          value={name}
          onChange={onChange}
          required
        />
        <textarea
          placeholder="Deskripsi Produk"
          name="description"
          value={description}
          onChange={onChange}
          required
        ></textarea>
        <input
          type="number"
          placeholder="Harga"
          name="price"
          value={price}
          onChange={onChange}
          required
        />
        <input
          type="file"
          name="image"
          onChange={onFileChange}
        />
        <button type="submit">Unggah Produk</button>
      </form>
    </div>
  );
};

export default UploadProductForm;