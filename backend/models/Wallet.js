const mongoose = require('mongoose');

// We store USDT in micro-units (6 decimals). Example: 1 USDT = 1_000_000 microUSDT
const WalletSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    balance: { type: Number, default: 0 }, // microUSDT integer
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wallet', WalletSchema);
