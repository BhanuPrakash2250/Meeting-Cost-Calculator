const mongoose = require("mongoose");

const ParticipantSchema = new mongoose.Schema({
  name: String,
  hourlyRate: Number,
});

const MeetingSchema = new mongoose.Schema(
  {
    participants: [ParticipantSchema],
    duration: Number,
    agenda: String,
    totalCost: Number,
    recommendation: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Meeting", MeetingSchema);
