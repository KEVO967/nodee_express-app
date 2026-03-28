const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Custom logger (BONUS)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Static HTML
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
    res.send("My Week 2 API!");
});

app.post("/user", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Name and email required"
        });
    }

    res.json({ message: `Hello, ${name}!` });
});

app.get("/user/:id", (req, res) => {
    res.send(`User ${req.params.id} profile`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});