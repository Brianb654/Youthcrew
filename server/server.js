// server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Load environment variables
dotenv.config();

const app = express();

// -------------------
// Middleware
// -------------------
app.use(express.json());
app.use(cors());

// -------------------
// Env variables
// -------------------
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env");
  process.exit(1);
}

// -------------------
// MongoDB connection
// -------------------
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// -------------------
// Routes
// -------------------

// Make sure these filenames exist in ./routes/
const userRoutes = require("./routes/user");
const announcementRoutes = require("./routes/announcement");
const wheelSpinRoutes = require("./routes/wheelspin");
const adminRoutes = require("./routes/admin");
const memberRoutes = require("./routes/memberRoutes"); // <-- fix here

// Attach routes
app.use("/api/users", userRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/wheelspins", wheelSpinRoutes);
app.use("/api/admin", adminRoutes); // admin login/register
app.use("/api/members", memberRoutes); // admin members


// -------------------
// Root route
// -------------------
app.get("/", (req, res) => res.send("YouthCrew API is running 🚀"));

// -------------------
// Start server
// -------------------
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
