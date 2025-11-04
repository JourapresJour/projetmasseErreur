const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../models/db');
const auth = require('../middleware/auth');

// Route de recherche de cadeaux
router.get('/', auth, async (req, res) => {
    try {
        const { query, category, minPrice, maxPrice } = req.query;
        const db = await connectToDatabase();
        
        let filter = {};

        if (query) {
            // CORRECTION CRUCIALE : Echapper le $ avec un backtick (`)
            filter.$or = [
                { name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (minPrice || maxPrice) {
            filter.price = {};
            // CORRECTION CRUCIALE : Echapper le $ avec un backtick (`)
            if (minPrice) filter.price['$gte'] = parseFloat(minPrice);
            if (maxPrice) filter.price['$lte'] = parseFloat(maxPrice);
        }

        const gifts = await db.collection('gifts').find(filter).toArray();
        res.json(gifts);

    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Failed to search gifts' });
    }
});

module.exports = router;
