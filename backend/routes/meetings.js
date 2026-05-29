const express = require("express");
const router = express.Router();
const Meeting = require("../models/Meeting");

const generateRecommendation = (cost, agenda) => {
  const lowerAgenda = agenda.toLowerCase();

  if (
    lowerAgenda.includes("planning") ||
    lowerAgenda.includes("client") ||
    lowerAgenda.includes("incident")
  ) {
    return "Worth It ✅ Important discussion.";
  }

  if (cost > 500) {
    return "Too Expensive ⚠️ Consider reducing attendees.";
  }

  if (
    lowerAgenda.includes("sync") ||
    lowerAgenda.includes("catchup")
  ) {
    return "Maybe avoid ❌ Could be handled asynchronously.";
  }

  return "Looks reasonable ✅";
};

router.post("/", async (req, res) => {
  try {
    const { participants, duration, agenda } = req.body;

    const hourlyTotal = participants.reduce(
      (sum, p) => sum + Number(p.hourlyRate),
      0
    );

    const totalCost = (hourlyTotal / 60) * duration;

    const recommendation = generateRecommendation(totalCost, agenda);

    const meeting = new Meeting({
      participants,
      duration,
      agenda,
      totalCost,
      recommendation,
    });

    await meeting.save();

    res.json(meeting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const meetings = await Meeting.find().sort({
      createdAt: -1,
    });

    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
