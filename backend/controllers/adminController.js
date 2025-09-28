const User = require('../models/User');
const Product = require('../models/Product');

exports.getAdminDashboard = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        const products = await Product.find().populate('seller', ['username']);

        res.json({ users, products });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};