const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const { loadAiConfig } = require('./src/config/aiConfig');
const { createApp } = require('./src/app');

const config = loadAiConfig();
const app = createApp({ config });
const PORT = process.env.PORT || 5000;

// Start Server locally if not running in a serverless environment like Vercel
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
