const express = require("express");
const router = express.Router();
const Rental = require("../models/Rental");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");

/* -------------------------------
   RENT A BOOK
---------------------------------*/
router.post("/rent/:bookId", auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    if (!book.available) {
      return res.status(400).json({ message: "Book not available" });
    }

    const rental = new Rental({
      user: req.user.id,
      book: book._id
    });

    book.available = false;

    await rental.save();
    await book.save();

    // ✅ Return the rental info along with book details
    const populatedRental = await Rental.findById(rental._id).populate("book");

    res.status(201).json({
      message: "Book rented successfully",
      rental: populatedRental
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Rent failed" });
  }
});

/* -------------------------------
   GET MY RENTALS
---------------------------------*/
router.get("/my", auth, async (req, res) => {
  try {
    const rentals = await Rental.find({
      user: req.user.id,
      returned: false
    }).populate("book");

    res.json(rentals || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch rentals" });
  }
});

/* -------------------------------
   RETURN BOOK
---------------------------------*/
router.put("/return/:rentalId", auth, async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.rentalId).populate("book");

    if (!rental) {
      return res.status(404).json({ message: "Rental not found" });
    }

    if (rental.returned) {
      return res.status(400).json({ message: "Book already returned" });
    }

    rental.returned = true;
    rental.book.available = true;

    await rental.book.save();
    await rental.save();

    res.json({ message: "Book returned successfully", rental });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Return failed" });
  }
});

module.exports = router;
