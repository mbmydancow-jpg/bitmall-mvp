const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Siapkan Multer untuk menangani unggahan file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage });

// @route   POST api/products
// @desc    Create a new product with image
// @access  Private
router.post('/', auth, upload.single('image'), async (req, res) => {
    const { name, description, price } = req.body;
    const seller = req.user.id;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    try {
        const newProduct = new Product({
            name,
            description,
            price,
            seller,
            image
        });

        const product = await newProduct.save();
        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/products
// @desc    Get all products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().populate('seller', 'username');
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;