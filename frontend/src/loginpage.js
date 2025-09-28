import React, { useState } from 'react';
import axios from 'axios';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const { email, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      console.log('Login berhasil, token:', res.data.token);
      alert('Login berhasil!');
    } catch (err) {
      console.error(err.response.data);
      alert('Login gagal. Periksa email dan kata sandi Anda.');
    }
  };

  return (
    <div className="login-container">
      <h2>Masuk ke Akun Bitmall</h2>
      <form onSubmit={onSubmit}>
        <input
          type="email"
          placeholder="Alamat Email"
          name="email"
          value={email}
          onChange={onChange}
          required
        />
        <input
          type="password"
          placeholder="Kata Sandi"
          name="password"
          value={password}
          onChange={onChange}
          required
        />
        <button type="submit">Masuk</button>
      </form>
    </div>
  );
};

export default LoginPage;