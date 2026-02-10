const express = require("express");
const router = express.Router();
const Member = require("../models/Member"); // ✅ Corrected import
const { protect } = require("../middleware/auth");

/* ======================
   PUBLIC: GET MEMBERS
====================== */
router.get("/", async (req, res) => {
  try {
    const members = await Member.find().sort({ _id: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch members" });
  }
});

/* ======================
   ADMIN: ADD MEMBER
====================== */
router.post("/", protect, async (req, res) => {
  try {
    const { name, email, phone, picture, canUpload } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const member = new Member({
      name,
      email,
      phone,
      picture,
      canUpload: canUpload || false,
    });

    await member.save();

    res.status(201).json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add member" });
  }
});

/* ======================
   ADMIN: UPDATE MEMBER
====================== */
router.put("/:id", protect, async (req, res) => {
  try {
    const updated = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

/* ======================
   ADMIN: DELETE MEMBER
====================== */
router.delete("/:id", protect, async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    await member.deleteOne();

    res.json({ message: "Member deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
