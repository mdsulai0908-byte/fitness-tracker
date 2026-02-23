const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  userId: String,
  name: String,
  duration: Number,
  calories: Number
});

module.exports = mongoose.model("Workout", workoutSchema);