const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Workout route working");
});

module.exports = router;  // 🔥 VERY IMPORTANT