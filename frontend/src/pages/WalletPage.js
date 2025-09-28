import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './WalletPage.css';

function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [transferData, setTransferData] = useState({ toEmail: '', amount: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchWalletData();
  }, []);

  const fetchWalletData = async () => {
    try {
      const [balanceRes, txRes] = await Promise.all([
        api.get('/api/wallet'),
        api.get('/api/wallet/txs')
      ]);
      setBalance(balanceRes.data.balanceDisplay);
      setTransactions(txRes.data);
    } catch (err) {
      console.error('Error fetching wallet data:', err);
    }
    setLoading(false);
  };

  const handleFaucet = async () => {
    try {
      const res = await api.post('/api/wallet/faucet');
      setBalance(res.data.balanceDisplay);
      alert('Faucet berhasil! +100 USDT telah ditambahkan ke wallet Anda.');
      fetchWalletData(); // Refresh transactions
    } catch (err) {
      console.error('Error using faucet:', err);
      alert('Gagal menggunakan faucet. Silakan coba lagi.');
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    if (!transferData.toEmail || !transferData.amount) {
      alert('Mohon isi email tujuan dan jumlah transfer.');
      return;
    }

    try {
      const res = await api.post('/api/wallet/transfer', transferData);
      setBalance(res.data.balanceDisplay);
      setTransferData({ toEmail: '', amount: '' });
      alert('Transfer berhasil!');
      fetchWalletData(); // Refresh transactions
    } catch (err) {
      console.error('Error transferring:', err);
      if (err.response) {
        alert('Transfer gagal: ' + (err.response.data.msg || 'Terjadi kesalahan'));
      } else {
        alert('Transfer gagal. Tidak dapat terhubung ke server.');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('id-ID');
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'faucet': return 'fas fa-faucet';
      case 'transfer': return 'fas fa-exchange-alt';
      case 'purchase': return 'fas fa-shopping-cart';
      default: return 'fas fa-coins';
    }
  };

  if (loading) {
    return (
      <div className="wallet-container">
        <div className="loading">Loading wallet...</div>
      </div>
    );
  }

  return (
    <div className="wallet-container">
      {/* Header */}
      <div className="wallet-header">
        <h1 className="wallet-title">USDT Wallet</h1>
        <p className="wallet-subtitle">Kelola saldo dan transaksi USDT Anda</p>
      </div>

      {/* Balance Card */}
      <div className="balance-card card">
        <div className="balance-header">
          <h2>Saldo Dompet</h2>
          <div className="balance-amount">
            <i className="fas fa-dollar-sign gold-text"></i>
            <span className="balance-value">{balance.toFixed(2)} USDT</span>
          </div>
        </div>
        
        <div className="balance-actions">
          <button onClick={handleFaucet} className="btn-gold faucet-btn">
            <i className="fas fa-faucet mr-2"></i> Demo Faucet (+100 USDT)
          </button>
        </div>
      </div>

      {/* Transfer Section */}
      <div className="transfer-card card">
        <h3 className="transfer-title">Transfer USDT</h3>
        <form onSubmit={handleTransfer} className="transfer-form">
          <div className="form-group">
            <label>Email Penerima</label>
            <input
              type="email"
              className="form-input"
              value={transferData.toEmail}
              onChange={(e) => setTransferData({...transferData, toEmail: e.target.value})}
              placeholder="user@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Jumlah (USDT)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              className="form-input"
              value={transferData.amount}
              onChange={(e) => setTransferData({...transferData, amount: e.target.value})}
              placeholder="0.00"
              required
            />
          </div>
          <button type="submit" className="btn-gold transfer-btn">
            <i className="fas fa-paper-plane mr-2"></i> Kirim Transfer
          </button>
        </form>
      </div>

      {/* Transaction History */}
      <div className="transactions-card card">
        <h3 className="transactions-title">Riwayat Transaksi</h3>
        {transactions.length > 0 ? (
          <div className="transactions-list">
            {transactions.map((tx, index) => (
              <div key={index} className="transaction-item">
                <div className="transaction-icon">
                  <i className={`${getTransactionIcon(tx.type)} gold-text`}></i>
                </div>
                <div className="transaction-details">
                  <div className="transaction-type">
                    {tx.type === 'faucet' && 'Demo Faucet'}
                    {tx.type === 'transfer' && 'Transfer'}
                    {tx.type === 'purchase' && 'Pembelian'}
                  </div>
                  <div className="transaction-date">{formatDate(tx.createdAt)}</div>
                  {tx.note && <div className="transaction-note">{tx.note}</div>}
                </div>
                <div className="transaction-amount">
                  <span className={tx.type === 'faucet' || (tx.type === 'transfer' && tx.to) ? 'amount-positive' : 'amount-negative'}>
                    {tx.type === 'faucet' || (tx.type === 'transfer' && tx.to) ? '+' : '-'}
                    {tx.amountDisplay.toFixed(2)} USDT
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-transactions">
            <i className="fas fa-history"></i>
            <p>Belum ada transaksi</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default WalletPage;
