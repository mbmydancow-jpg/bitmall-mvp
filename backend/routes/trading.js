const express = require('express');
const router = express.Router();

// Route dasar untuk pengujian
router.get('/', (req, res) => {
    res.send('Trading API is running successfully.');
});

module.exports = router;