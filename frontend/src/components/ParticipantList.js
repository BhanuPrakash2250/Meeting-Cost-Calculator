import React from "react";

const ParticipantList = ({
  participants,
  removeParticipant,
}) => {
  return (
    <div>
      <h3>Participants</h3>

      {participants.map((p, index) => (
        <div className="participant" key={index}>
          <span>
            {p.name} - ${p.hourlyRate}/hr
          </span>

          <button onClick={() => removeParticipant(index)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default ParticipantList;
