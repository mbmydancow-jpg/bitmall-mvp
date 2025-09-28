const User = require('../models/User');

const DUMMY_ASSET_PRICE = 1000; // Harga aset dummy, misal 1 BTC = $1000

exports.getPrice = (req, res) => {
    res.json({ price: DUMMY_ASSET_PRICE });
};

exports.executeTrade = async (req, res) => {
    const { type, amount } = req.body;
    const userId = req.user.id;

    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        // Kita akan mengasumsikan saldo uang (cash) dan aset tersimpan di model User
        if (type === 'buy') {
            const cost = amount * DUMMY_ASSET_PRICE;
            if (user.balance < cost) {
                return res.status(400).json({ msg: 'Insufficient balance' });
            }
            user.balance -= cost;
            user.asset_balance += amount;
        } else if (type === 'sell') {
            if (user.asset_balance < amount) {
                return res.status(400).json({ msg: 'Insufficient asset balance' });
            }
            const earnings = amount * DUMMY_ASSET_PRICE;
            user.balance += earnings;
            user.asset_balance -= amount;
        }

        await user.save();
        res.json({ msg: 'Trade executed successfully', user });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};