const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

// helpers
const USDT_DECIMALS = 6; // microUSDT
const toMicro = (amount) => Math.round(Number(amount) * Math.pow(10, USDT_DECIMALS));
const toDisplay = (micro) => (Number(micro || 0) / Math.pow(10, USDT_DECIMALS));

async function ensureWallet(userId) {
  let wallet = await Wallet.findOne({ user: userId });
  if (!wallet) {
    wallet = await Wallet.create({ user: userId, balance: 0 });
  }
  return wallet;
}

// GET /api/wallet - get own wallet balance
router.get('/', auth, async (req, res) => {
  try {
    const wallet = await ensureWallet(req.user.id);
    return res.json({ balance: wallet.balance, balanceDisplay: toDisplay(wallet.balance) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/wallet/txs - get recent transactions
router.get('/txs', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const txs = await Transaction.find({ $or: [{ from: userId }, { to: userId }] })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return res.json(txs.map(tx => ({ ...tx, amountDisplay: toDisplay(tx.amount) })));
  } catch (e) {
    console.error(e);
    return res.status(500).json({ msg: 'Server Error' });
  }
});

// POST /api/wallet/faucet - credit fixed demo amount
router.post('/faucet', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const wallet = await ensureWallet(userId);
    const creditMicro = toMicro(100); // +100 USDT demo
    wallet.balance += creditMicro;
    await wallet.save();
    await Transaction.create({ type: 'faucet', to: userId, amount: creditMicro, note: 'Demo faucet credit' });
    return res.json({ balance: wallet.balance, balanceDisplay: toDisplay(wallet.balance) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ msg: 'Server Error' });
  }
});

// POST /api/wallet/transfer { toEmail, amount }
router.post('/transfer', auth, async (req, res) => {
  try {
    const { toEmail, amount } = req.body; // amount in USDT (string/number)
    if (!toEmail || !amount) return res.status(400).json({ msg: 'toEmail and amount are required' });

    const amountMicro = toMicro(amount);
    if (amountMicro <= 0) return res.status(400).json({ msg: 'Amount must be > 0' });

    const senderId = req.user.id;
    const recipient = await User.findOne({ email: toEmail });
    if (!recipient) return res.status(404).json({ msg: 'Recipient not found' });

    const senderWallet = await ensureWallet(senderId);
    if (senderWallet.balance < amountMicro) return res.status(400).json({ msg: 'Insufficient balance' });

    const recipientWallet = await ensureWallet(recipient._id);

    // simple transfer (no DB transaction for demo)
    senderWallet.balance -= amountMicro;
    recipientWallet.balance += amountMicro;
    await senderWallet.save();
    await recipientWallet.save();

    await Transaction.create({ type: 'transfer', from: senderId, to: recipient._id, amount: amountMicro });

    return res.json({ balance: senderWallet.balance, balanceDisplay: toDisplay(senderWallet.balance) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
