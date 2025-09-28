const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema(
  {
    from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    to: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    type: { type: String, enum: ['faucet', 'transfer', 'purchase'], required: true },
    amount: { type: Number, required: true }, // microUSDT
    note: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', TransactionSchema);
