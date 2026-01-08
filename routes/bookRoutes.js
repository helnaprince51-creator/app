const express = require("express");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

/* GET ALL BOOKS */
router.get("/", auth, async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

/* GET SINGLE BOOK */
router.get("/:id", auth, async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

/* ADD BOOK (ADMIN ONLY) */
router.post("/", auth, adminOnly, async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.status(201).json(book);
});

/* TOGGLE AVAILABILITY */
router.put("/toggle-book/:id", auth, adminOnly, async (req, res) => {
  const book = await Book.findById(req.params.id);
  book.available = !book.available;
  await book.save();
  res.json(book);
});

/* LIKE BOOK */
router.post("/:id/like", auth, async (req, res) => {
  const book = await Book.findById(req.params.id);
  book.likes += 1;
  await book.save();
  res.json(book);
});

/* COMMENT BOOK */
router.post("/:id/comment", auth, async (req, res) => {
  const book = await Book.findById(req.params.id);
  book.comments.push({
    text: req.body.text,
    user: req.user.id
  });
  await book.save();
  res.json(book);
});

module.exports = router;
