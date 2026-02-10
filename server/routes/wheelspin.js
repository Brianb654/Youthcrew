// server/routes/wheelspin.js
const express = require("express");
const router = express.Router();
const SpinResult = require("../models/SpinResult");
const Member = require("../models/Member");
const Schedule = require("../models/Schedule");
const { verifyAdmin } = require("../middleware/auth");

// -------------------
// Helper Functions
// -------------------

// Shuffle members randomly
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Generate contribution dates
function generateDates(startDate, interval, count, dayOfWeek) {
  const dates = [];
  let date = new Date(startDate);

  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const targetDay = daysOfWeek.indexOf(dayOfWeek);

  // Move to first correct day
  while (date.getDay() !== targetDay) {
    date.setDate(date.getDate() + 1);
  }

  for (let i = 0; i < count; i++) {
    dates.push(new Date(date));
    date.setDate(date.getDate() + interval * 7); // interval in weeks
  }
  return dates;
}

// -------------------
// SCHEDULE ROUTES
// -------------------

// Create schedule (admin only)
router.post("/schedule", verifyAdmin, async (req, res) => {
  try {
    const { interval, day, startDate } = req.body;

    const schedule = new Schedule({
      interval,
      day,
      startDate,
      createdBy: req.user.id,
    });

    await schedule.save();
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all schedules
router.get("/schedules", async (req, res) => {
  try {
    const schedules = await Schedule.find().sort({ createdAt: -1 });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------
// SPIN ROUTES
// -------------------

// Spin wheel (admin only)
router.post("/spin", verifyAdmin, async (req, res) => {
  try {
    const { year, scheduleId } = req.body;

    // Check if spin already exists for this year
    const existing = await SpinResult.findOne({ year });
    if (existing) return res.status(400).json({ message: "Spin already done for this year" });

    // Fetch all members
    const members = await Member.find();
    if (!members.length) return res.status(400).json({ message: "No members found" });

    // Shuffle members
    const shuffled = shuffle(members);

    // Fetch schedule
    const schedule = await Schedule.findById(scheduleId);
    if (!schedule) return res.status(400).json({ message: "Schedule not found" });

    // Generate contribution dates
    const dates = generateDates(schedule.startDate, schedule.interval, members.length, schedule.day);

    // Map members to order + dates
    const order = shuffled.map((m, i) => ({
      number: i + 1,
      memberId: m._id,
      receiveDate: dates[i],
    }));

    // Save spin result
    const spin = new SpinResult({
      year,
      order,
      createdBy: req.user.id,
    });

    await spin.save();
    res.json(spin);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get spin result for a year (all users)
router.get("/:year", async (req, res) => {
  try {
    const year = parseInt(req.params.year);
    const spin = await SpinResult.findOne({ year }).populate("order.memberId");
    if (!spin) return res.status(404).json({ message: "No spin found for this year" });
    res.json(spin);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
