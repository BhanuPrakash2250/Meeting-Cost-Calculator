import React, { useEffect, useState } from "react";
import "./App.css";

import Hero from "./components/Hero";
import AddParticipant from "./components/AddParticipant";
import ParticipantList from "./components/ParticipantList";
import MeetingForm from "./components/MeetingForm";
import History from "./components/History";

import API from "./services/api";

function App() {
  const [participants, setParticipants] = useState([]);
  const [duration, setDuration] = useState(60);
  const [agenda, setAgenda] = useState("");
  const [history, setHistory] = useState([]);

  const addParticipant = (participant) => {
    setParticipants([...participants, participant]);
  };

  const removeParticipant = (index) => {
    const updated = participants.filter((_, i) => i !== index);
    setParticipants(updated);
  };

  const totalCost =
    (participants.reduce((sum, p) => sum + Number(p.hourlyRate), 0) / 60) *
    duration;

  const getRecommendation = () => {
    const text = agenda.toLowerCase();

    if (text.includes("planning") || text.includes("client")) {
      return "Worth It ✅";
    }

    if (totalCost > 500) {
      return "Too Expensive ⚠️";
    }

    if (text.includes("sync") || text.includes("catchup")) {
      return "Maybe Avoid ❌";
    }

    return "Looks Fine ✅";
  };

  const saveMeeting = async () => {
    await API.post("/meetings", {
      participants,
      duration,
      agenda,
    });

    fetchHistory();

    alert("Meeting Saved!");
  };

  const fetchHistory = async () => {
    const res = await API.get("/meetings");
    setHistory(res.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="app-shell">
      <Hero />

      <div className="dashboard-grid">
        <section className="panel card-shadow">
          <div className="panel-top">
            <span className="panel-tag">Live Meeting Dashboard</span>
            <h2>Calculate Meeting Cost</h2>
          </div>

          <AddParticipant addParticipant={addParticipant} />

          <ParticipantList
            participants={participants}
            removeParticipant={removeParticipant}
          />
        </section>

        <section className="panel card-shadow accent-panel">
          <div className="panel-top">
            <span className="panel-tag">Instant Estimates</span>
            <h2>Meeting Summary</h2>
          </div>

          <MeetingForm
            duration={duration}
            setDuration={setDuration}
            agenda={agenda}
            setAgenda={setAgenda}
            totalCost={totalCost}
            recommendation={getRecommendation()}
            saveMeeting={saveMeeting}
          />
        </section>
      </div>

      <section className="panel history-panel card-shadow">
        <div className="panel-top">
          <span className="panel-tag">Saved Sessions</span>
          <h2>Meeting History</h2>
        </div>

        <History history={history} />
      </section>
    </div>
  );
}

export default App;
