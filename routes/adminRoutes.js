const express = require("express");
const Book = require("../models/Book");
const User = require("../models/User"); // ✅ ADD THIS
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

/* ===================== USERS ===================== */

/* GET ALL USERS (ADMIN ONLY) */
router.get("/users", auth, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* BLOCK / UNBLOCK USER */
router.put("/users/toggle-block/:id", auth, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.blocked = !user.blocked;
    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Action failed" });
  }
});

/* ===================== BOOKS ===================== */

/* ADD BOOK */
router.post("/add-book", auth, adminOnly, async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: "Failed to add book" });
  }
});

/* TOGGLE BOOK */
router.put("/toggle-book/:id", auth, adminOnly, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    book.available = !book.available;
    await book.save();

    res.json(book);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

module.exports = router;
