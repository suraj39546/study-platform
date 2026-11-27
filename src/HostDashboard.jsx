
import { useState } from "react";
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer
} from "@livekit/components-react";
import "@livekit/components-styles";

function HostDashboard({ onLogout }) {
  const [className, setClassName] = useState("12");
  const [subject, setSubject] = useState("Physics");
  const [room, setRoom] = useState("");
  const [token, setToken] = useState("");
  const [serverUrl, setServerUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startClass = async () => {
    setLoading(true);
    setError("");

    const roomName = `study-class-${className}-${subject.toLowerCase()}`;

    try {
      const response = await fetch("http://localhost:5000/get-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          roomName,
          participantName: "Host"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to start class");
      }

      setRoom(roomName);
      setToken(data.token);
      setServerUrl(data.serverUrl);
    } catch (err) {
      setError(err.message || "Connection failed");
    } finally {
      setLoading(false);
    }
  };

  const endClass = () => {
    setRoom("");
    setToken("");
    setServerUrl("");
  };

  if (token && serverUrl) {
    return (
      <div style={{ minHeight: "100vh", background: "#101827", color: "white" }}>
        <div style={{
          padding: "15px 25px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div>
            <h2 style={{ margin: 0 }}>STUDY+</h2>
            <p style={{ margin: "5px 0" }}>
              Live Class: Class {className} - {subject}
            </p>
          </div>

          <button onClick={endClass} style={buttonStyle}>
            End Class
          </button>
        </div>

        <LiveKitRoom
          token={token}
          serverUrl={serverUrl}
          connect={true}
          video={true}
          audio={true}
          onDisconnected={endClass}
        >
          <RoomAudioRenderer />
          <VideoConference />
        </LiveKitRoom>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#101827",
      color: "white",
      padding: "30px",
      boxSizing: "border-box"
    }}>
      <div style={{
        maxWidth: "650px",
        margin: "40px auto",
        background: "#1e293b",
        padding: "30px",
        borderRadius: "15px"
      }}>
        <h1>STUDY+ Host Dashboard</h1>
        <p>Manage your live classes.</p>

        <label>Select Class</label>
        <select
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          style={inputStyle}
        >
          <option value="9">Class 9</option>
          <option value="10">Class 10</option>
          <option value="11">Class 11</option>
          <option value="12">Class 12</option>
        </select>

        <label>Select Subject</label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={inputStyle}
        >
          {["Hindi", "English", "Mathematics", "Science",
            "Physics", "Chemistry", "Biology",
            "Accountancy", "Economics", "History",
            "Political Science", "Geography"].map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
        </select>

        {error && (
          <p style={{ color: "#f87171" }}>{error}</p>
        )}

        <button
          onClick={startClass}
          disabled={loading}
          style={buttonStyle}
        >
          {loading ? "Starting..." : "Start Live Class"}
        </button>

        {onLogout && (
          <button
            onClick={onLogout}
            style={{ ...buttonStyle, background: "#475569", marginTop: "12px" }}
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "10px 0 20px",
  borderRadius: "8px",
  border: "1px solid #475569",
  background: "#0f172a",
  color: "white",
  fontSize: "16px"
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px"
};

export default HostDashboard;
