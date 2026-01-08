const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Rental = require("../models/Rental");
const auth = require("../middleware/authMiddleware");

/* GET PROFILE */
router.get("/profile", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  const rentedCount = await Rental.countDocuments({
    user: req.user.id,
    returned: false
  });

  res.json({ user, rentedCount });
});

/* UPDATE PROFILE */
router.put("/profile", auth, async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    { new: true }
  ).select("-password");

  res.json(updated);
});

module.exports = router;
