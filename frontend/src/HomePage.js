import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from '../components/ProductList';
import UploadProductForm from '../components/UploadProductForm';
import SearchBar from '../components/SearchBar'; // Impor SearchBar

const HomePage = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearchResults = (results) => {
    setProducts(results);
  };

  return (
    <div className="homepage-container">
      <SearchBar onSearch={handleSearchResults} />
      <h2>Produk Terbaru</h2>
      <ProductList products={products} />
      <hr />
      <UploadProductForm />
    </div>
  );
};

export default HomePage;