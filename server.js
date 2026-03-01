const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const PORT = 3000;
const SECRET_KEY = "supersecretkey";

/* ------------------ Home Route (ADD THIS) ------------------ */
app.get("/", (req, res) => {
  res.send("Welcome to the Bookstore API 🚀");
});

/* ------------------ In-Memory JSON Database ------------------ */

let books = [
  {
    isbn: "1111",
    title: "Node.js Basics",
    author: "John Doe",
    reviews: []
  },
  {
    isbn: "2222",
    title: "Mastering Express",
    author: "Jane Smith",
    reviews: []
  }
];

let users = [];

/* ------------------ Middleware ------------------ */

function authenticateToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "Access denied" });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

/* ------------------ Routes ------------------ */

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

/* ------------------ Start Server ------------------ */

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});