const express = require("express");
const Note = require("../models/Note");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE note
router.post("/", auth, async (req, res) => {
  const note = await Note.create({
    userId: req.user.id,
    title: req.body.title,
    content: req.body.content,
  });

  res.json(note);
});

// GET all notes for user
router.get("/", auth, async (req, res) => {
  const notes = await Note.find({ userId: req.user.id });
  res.json(notes);
});

// UPDATE note
router.put("/:id", auth, async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true },
  );

  res.json(note);
});

// DELETE note
router.delete("/:id", auth, async (req, res) => {
  await Note.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });

  res.json({ message: "Deleted successfully" });
});

module.exports = router;
