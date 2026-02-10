const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: false }, // admin flag
  profilePic: { type: String, default: "" },  // optional
  enabled: { type: Boolean, default: true }   // admin can disable members
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
