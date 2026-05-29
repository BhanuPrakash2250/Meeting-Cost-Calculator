import React from "react";

const History = ({ history }) => {
  return (
    <div>
      <h2>Meeting History</h2>

      {history.map((meeting) => (
        <div className="history-card" key={meeting._id}>
          <p>
            <strong>Agenda:</strong> {meeting.agenda}
          </p>

          <p>
            <strong>Cost:</strong> ${meeting.totalCost.toFixed(2)}
          </p>

          <p>
            <strong>Recommendation:</strong>{" "}
            {meeting.recommendation}
          </p>
        </div>
      ))}
    </div>
  );
};

export default History;
