const mongoose = require("mongoose");

const spinResultSchema = new mongoose.Schema({
  year: { type: Number, required: true, unique: true },
  order: [
    {
      number: { type: Number, required: true },
      memberId: { type: mongoose.Schema.Types.ObjectId, ref: "Member" },
      receiveDate: { type: Date },
    }
  ],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin who spun
}, { timestamps: true });

module.exports = mongoose.model("SpinResult", spinResultSchema);

