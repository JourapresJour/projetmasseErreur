const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/gifts', require('./routes/gitRoutes'));
app.use('/api/gifts/search', require('./routes/searchRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    // Changement crucial ici : utiliser la concaténation (+) au lieu des backticks ()
    console.log('Server running on port ' + PORT); 
});

module.exports = app;
