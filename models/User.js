const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  place: String,
  age: Number,
  email: { type: String, unique: true },
  education: String,
  phone: String,
  password: String,
  role: { type: String, default: "user" },
  blocked: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", userSchema);
