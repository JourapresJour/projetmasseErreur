const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../models/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register route
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const db = await connectToDatabase();
        
        // Check if user exists using collection.findOne()
        const existingUser = await db.collection('users').findOne({ 
            $or: [{ email }, { username }] 
        });
        
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        
        // Hash password and create user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            username,
            email,
            password: hashedPassword,
            createdAt: new Date()
        };
        
        await db.collection('users').insertOne(newUser);
        res.status(201).json({ message: 'User created successfully' });
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Login route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const db = await connectToDatabase();
        
        // Find current user in database using collection.findOne()
        const user = await db.collection('users').findOne({ email });
        
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign(
            { userId: user._id, username: user.username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '24h' }
        );
        
        res.json({ token, username: user.username });
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
