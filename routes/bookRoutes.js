const express = require("express");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

router.post("/like/:id", auth, async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } });
  res.json({ message: "Liked" });
});

module.exports = router;
