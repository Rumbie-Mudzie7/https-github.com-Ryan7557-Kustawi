const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const chatRoutes = require('./routes/chatRoutes');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(helmet());

// Register API Routes (mount on both /api and root to handle Vercel serverless pathing)
app.use('/api', chatRoutes);
app.use('/', chatRoutes);

// Root Endpoint
app.get('/', (req, res) => {
    res.send('KIT Chatbot API is running');
});

// Start Server locally if not running in a serverless environment like Vercel
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
