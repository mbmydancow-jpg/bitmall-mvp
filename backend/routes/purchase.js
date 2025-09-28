const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

// Helper functions
const USDT_DECIMALS = 6;
const toMicro = (amount) => Math.round(Number(amount) * Math.pow(10, USDT_DECIMALS));
const toDisplay = (micro) => (Number(micro || 0) / Math.pow(10, USDT_DECIMALS));

async function ensureWallet(userId) {
  let wallet = await Wallet.findOne({ user: userId });
  if (!wallet) {
    wallet = await Wallet.create({ user: userId, balance: 0 });
  }
  return wallet;
}

// POST /api/purchase - Purchase a product with USDT
router.post('/', auth, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = req.user.id;

    if (!productId) {
      return res.status(400).json({ msg: 'Product ID is required' });
    }

    // Get product details
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    // Calculate total cost
    const totalCost = product.price * quantity;
    const totalCostMicro = toMicro(totalCost);

    // Get user wallet
    const wallet = await ensureWallet(userId);

    // Check if user has sufficient balance
    if (wallet.balance < totalCostMicro) {
      return res.status(400).json({ 
        msg: 'Insufficient USDT balance',
        required: toDisplay(totalCostMicro),
        available: toDisplay(wallet.balance)
      });
    }

    // Deduct balance
    wallet.balance -= totalCostMicro;
    await wallet.save();

    // Record transaction
    await Transaction.create({
      type: 'purchase',
      from: userId,
      amount: totalCostMicro,
      note: `Purchase: ${product.name} (x${quantity})`
    });

    return res.json({
      success: true,
      msg: 'Purchase successful!',
      product: {
        name: product.name,
        price: product.price,
        quantity: quantity,
        total: totalCost
      },
      remainingBalance: toDisplay(wallet.balance)
    });

  } catch (err) {
    console.error('Purchase error:', err);
    return res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
