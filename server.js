// server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serve index.html and other static files

app.post('/predict', (req, res) => {
    const { bedrooms, bathrooms, sqft } = req.body;

    const predictedPrice = 50000 + bedrooms * 10000 + bathrooms * 5000 + sqft * 50;

    res.json({ price: predictedPrice });
});

const PORT = process.env.PORT || 3000;

// Only start a listening server when run directly (local dev or Render).
// Vercel imports `app` as a serverless function handler instead.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`✅ Node.js server running on port ${PORT}`);
    });
}

module.exports = app;
