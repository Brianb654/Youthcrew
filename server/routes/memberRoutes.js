const express = require("express");
const router = express.Router();
const { verifyAdmin } = require("../middleware/auth");
const Member = require("../models/Member");

// Create a new member (Admin only)
router.post("/", verifyAdmin, async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Admin user not found" });

    // Ensure role is correct case
    if (req.body.role) {
      const allowedRoles = [
        "Member",
        "Secretary",
        "Treasurer",
        "Chairperson",
        "Vice-Chairperson",
        "Public Relations Officer",
        "Events Coordinator",
        "Committee Member",
        "Moderator"
      ];
      if (!allowedRoles.includes(req.body.role)) {
        return res.status(400).json({ message: `Invalid role. Allowed roles: ${allowedRoles.join(", ")}` });
      }
    }

    const newMember = new Member(req.body);
    const savedMember = await newMember.save();

    res.status(201).json(savedMember);
  } catch (err) {
    console.error("Create member error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all members (admin sees full details, members see limited)
router.get("/", async (req, res) => {
  try {
    let members;

    let isAdmin = false;
    if (req.headers.authorization) {
      const token = req.headers.authorization.split(" ")[1];
      if (token) {
        const decoded = require("jsonwebtoken").verify(token, process.env.JWT_SECRET);
        const admin = await require("../models/Admin").findById(decoded.id);
        if (admin) isAdmin = true;
      }
    }

    if (isAdmin) {
      members = await Member.find();
    } else {
      members = await Member.find().select("name picture role");
    }

    res.status(200).json(members);
  } catch (err) {
    console.error("Get members error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update member (admin only)
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Admin user not found" });

    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedMember) return res.status(404).json({ message: "Member not found" });

    res.status(200).json(updatedMember);
  } catch (err) {
    console.error("Update member error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete member (admin only)
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Admin user not found" });

    const deletedMember = await Member.findByIdAndDelete(req.params.id);
    if (!deletedMember) return res.status(404).json({ message: "Member not found" });

    res.status(200).json({ message: "Member deleted successfully" });
  } catch (err) {
    console.error("Delete member error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
