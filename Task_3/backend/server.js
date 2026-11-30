
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Responsive Pricing Cards API!");
});

// Test route
app.get("/api/test", (req, res) => {
    res.json({
        message: "Backend is working successfully!"
    });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
