const mongoose = require("mongoose");

const rentalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  rentedAt: { type: Date, default: Date.now },
  returned: { type: Boolean, default: false }
});

module.exports = mongoose.model("Rental", rentalSchema);
