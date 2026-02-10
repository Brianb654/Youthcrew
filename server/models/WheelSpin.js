const mongoose = require("mongoose");

const wheelSpinSchema = new mongoose.Schema({
  player: { type: String, required: true },     // e.g., user or participant
  points: { type: Number, required: true },     // points won
  prize: { type: String },                      // optional prize name
  createdAt: { type: Date, default: Date.now }  // automatic timestamp
});

module.exports = mongoose.model("WheelSpin", wheelSpinSchema);
