const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Get all items
router.get('/', async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add item (Admin only - middleware typically used here, simplified for now)
router.post('/', async (req, res) => {
    try {
        const { title, image, category, price, size, fabric } = req.body;
        const newItem = new Item({ title, image, category, price, size, fabric });
        await newItem.save();
        res.status(201).json(newItem);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
