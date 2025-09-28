import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TradingPage = () => {
    const [price, setPrice] = useState(0);
    const [amount, setAmount] = useState(0);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchPriceAndUser = async () => {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            try {
                const priceRes = await axios.get('http://localhost:5000/api/trading/price');
                setPrice(priceRes.data.price);
                
                const userRes = await axios.get('http://localhost:5000/api/auth', config);
                setUser(userRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPriceAndUser();
    }, []);

    const handleTrade = async (type) => {
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        
        try {
            const res = await axios.post('http://localhost:5000/api/trading/trade', { type, amount }, config);
            alert(`Trade berhasil: ${res.data.msg}`);
            setUser(res.data.user); // Perbarui saldo di UI
        } catch (err) {
            console.error(err);
            alert(`Trade gagal: ${err.response.data.msg}`);
        }
    };

    if (!user) {
        return <div>Harap login untuk mengakses halaman trading.</div>;
    }

    return (
        <div className="trading-container">
            <h2>Halaman Trading</h2>
            <p>Harga Aset: ${price}</p>
            <p>Saldo Anda: ${user.balance.toFixed(2)}</p>
            <p>Jumlah Aset Anda: {user.asset_balance.toFixed(2)}</p>
            
            <input
                type="number"
                placeholder="Jumlah Aset"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <button onClick={() => handleTrade('buy')}>Beli</button>
            <button onClick={() => handleTrade('sell')}>Jual</button>
        </div>
    );
};

export default TradingPage;