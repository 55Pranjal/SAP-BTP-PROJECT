const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;

// Enable CORS for all routes
app.use(cors());

// Serve the main frontend application
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'app', 'index.html'));
});

// Serve static files from app directory
app.use(express.static(path.join(__dirname, 'app')));

app.listen(port, () => {
    console.log(`Frontend server running on http://localhost:${port}`);
    console.log(`API server running on http://localhost:4004`);
});
