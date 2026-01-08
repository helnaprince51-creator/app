const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  text: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: String,
  year: Number,
  isbn: String,
  image: String,

  available: {
    type: Boolean,
    default: true
  },

  likes: {
    type: Number,
    default: 0
  },

  comments: [commentSchema]
});

module.exports = mongoose.model("Book", bookSchema);
