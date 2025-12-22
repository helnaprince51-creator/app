const mongoose = require("mongoose");

const rentalSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  bookId: mongoose.Schema.Types.ObjectId,
  rentedAt: { type: Date, default: Date.now },
  expiresAt: Date,
  returned: { type: Boolean, default: false }
});

module.exports = mongoose.model("Rental", rentalSchema);
