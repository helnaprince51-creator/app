const express = require("express");
const Book = require("../models/Book");
const User = require("../models/User");
const router = express.Router();

router.post("/add-book", async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
});

router.put("/toggle-book/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  book.available = !book.available;
  await book.save();
  res.json(book);
});

router.get("/users", async (req, res) => {
  res.json(await User.find());
});

router.put("/block/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  user.blocked = !user.blocked;
  await user.save();
  res.json(user);
});

module.exports = router;
