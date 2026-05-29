import React from "react";

const MeetingForm = ({
  duration,
  setDuration,
  agenda,
  setAgenda,
  totalCost,
  saveMeeting,
  recommendation,
}) => {
  return (
    <div className="meeting-form">
      <input
        type="number"
        placeholder="Meeting Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <textarea
        placeholder="Meeting Agenda"
        value={agenda}
        onChange={(e) => setAgenda(e.target.value)}
      />

      <h2>Total Cost: ${totalCost.toFixed(2)}</h2>

      <h3>{recommendation}</h3>

      <button onClick={saveMeeting}>
        Save Meeting
      </button>
    </div>
  );
};

export default MeetingForm;
