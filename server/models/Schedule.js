const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  interval: { type: Number, required: true }, // 1=weekly, 2=bi-weekly
  day: { type: String, required: true }, // "Sunday", "Wednesday", etc
  startDate: { type: Date, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

module.exports = mongoose.model("Schedule", scheduleSchema);
