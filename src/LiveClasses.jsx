
import { useState } from "react";
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer
} from "@livekit/components-react";
import "@livekit/components-styles";
import "./LiveClasses.css";

function LiveClasses({ onBack, student }) {
  const [activeTab, setActiveTab] = useState("live");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [connection, setConnection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subjects = [
    {
      name: "Physics",
      teacher: "Physics Teacher",
      time: "10:00 AM",
      status: "Upcoming",
      className: "12"
    },
    {
      name: "Chemistry",
      teacher: "Chemistry Teacher",
      time: "12:00 PM",
      status: "Upcoming",
      className: "12"
    },
    {
      name: "Mathematics",
      teacher: "Maths Teacher",
      time: "02:00 PM",
      status: "Upcoming",
      className: "12"
    },
    {
      name: "Biology",
      teacher: "Biology Teacher",
      time: "04:00 PM",
      status: "Upcoming",
      className: "12"
    }
  ];

  const filteredSubjects = subjects.filter(
    (item) =>
      !student?.className ||
      item.className === student.className
  );

  const joinClass = async (subject) => {
    setLoading(true);
    setError("");
    setSelectedSubject(subject);

    try {
      const response = await fetch("http://localhost:5000/get-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          roomName: `study-class-${subject.className}-${subject.name.toLowerCase()}`,
          participantName: student?.name || "Student"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to join class");
      }

      setConnection({
        token: data.token,
        serverUrl: data.serverUrl
      });
    } catch (err) {
      setError(err.message || "Connection failed. Please try again.");
      setSelectedSubject(null);
    } finally {
      setLoading(false);
    }
  };

  const leaveClass = () => {
    setConnection(null);
    setSelectedSubject(null);
  };

  if (connection && selectedSubject) {
    return (
      <div style={{ minHeight: "100vh", background: "#080d1b", color: "white" }}>
        <div style={{ padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>
            STUDY<span style={{ color: "#38bdf8" }}>+</span>
            {" - "}{selectedSubject.name}
          </h2>
          <button onClick={leaveClass}>Leave Class</button>
        </div>

        <LiveKitRoom
          video={true}
          audio={true}
          token={connection.token}
          serverUrl={connection.serverUrl}
          connect={true}
          onDisconnected={leaveClass}
          style={{ height: "calc(100vh - 65px)" }}
        >
          <VideoConference />
          <RoomAudioRenderer />
        </LiveKitRoom>
      </div>
    );
  }

  return (
    <div className="live-page">
      <nav className="live-navbar">
        <h2>STUDY<span>+</span></h2>
        <button onClick={onBack}>← Dashboard</button>
      </nav>

      <section className="live-header">
        <p className="live-tagline">STUDY+ ONLINE LEARNING</p>
        <h1>Live Classes</h1>
        <p>
          Welcome {student?.name || "Student"}!
          Continue your learning journey.
        </p>
      </section>

      <div className="live-tabs">
        <button
          className={activeTab === "live" ? "selected" : ""}
          onClick={() => setActiveTab("live")}
        >
          Live Classes
        </button>

        <button
          className={activeTab === "upcoming" ? "selected" : ""}
          onClick={() => setActiveTab("upcoming")}
        >
          Upcoming Classes
        </button>
      </div>

      <section className="live-content">
        {error && (
          <p style={{ color: "#ff6b6b", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        {activeTab === "live" ? (
          <>
            <h2>Available Classes</h2>

            <div className="live-grid">
              {filteredSubjects.map((subject, index) => (
                <div className="live-card" key={index}>
                  <div className="live-card-top">
                    <span>{subject.name}</span>
                    <span className="upcoming-badge">
                      {subject.status}
                    </span>
                  </div>

                  <h3>{subject.name}</h3>
                  <p>Teacher: {subject.teacher}</p>
                  <p>Class: {subject.className}</p>
                  <p>Time: {subject.time}</p>

                  <button
                    className="join-live-btn"
                    onClick={() => joinClass(subject)}
                    disabled={loading}
                  >
                    {loading && selectedSubject?.name === subject.name
                      ? "Connecting..."
                      : "Join Class"}
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="upcoming-section">
            <h2>Upcoming Classes</h2>
            <p>Your scheduled classes will appear here.</p>

            {filteredSubjects.map((subject, index) => (
              <div className="upcoming-item" key={index}>
                <div>
                  <h3>{subject.name}</h3>
                  <p>{subject.teacher}</p>
                </div>
                <strong>{subject.time}</strong>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default LiveClasses;
