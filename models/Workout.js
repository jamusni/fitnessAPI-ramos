const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Workout name is required"],
    trim: true
  },
  duration: {
    type: Number,
    required: [true, "Duration is required"],
    min: [1, "Duration must be at least 1 minute"]
  },
  dateAdded: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ["pending", "in-progress", "complete"],  // add "in-progress"
    default: "pending"
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});

module.exports = mongoose.model("Workout", workoutSchema);
