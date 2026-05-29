import React, { useState } from "react";

const AddParticipant = ({ addParticipant }) => {
  const [name, setName] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !hourlyRate) return;

    addParticipant({
      name,
      hourlyRate,
    });

    setName("");
    setHourlyRate("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Hourly Rate"
        value={hourlyRate}
        onChange={(e) => setHourlyRate(e.target.value)}
      />

      <button>Add</button>
    </form>
  );
};

export default AddParticipant;
