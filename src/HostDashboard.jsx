
import { useState } from "react";
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer
} from "@livekit/components-react";
import "@livekit/components-styles";

const API_URL = "http://localhost:5000";

function HostDashboard({ onLogout }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authToken, setAuthToken] = useState(
    () => sessionStorage.getItem("hostAuthToken") || ""
  );

  const [className, setClassName] = useState("12");
  const [subject, setSubject] = useState("Physics");
  const [room, setRoom] = useState("");
  const [token, setToken] = useState("");
  const [serverUrl, setServerUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/host-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      sessionStorage.setItem("hostAuthToken", data.token);
      setAuthToken(data.token);
      setPassword("");
    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const startClass = async () => {
    setLoading(true);
    setError("");

    const safeSubject = subject.toLowerCase().trim().replace(/\s+/g, "-");
    const roomName = `study-class-${className}-${safeSubject}`;

    try {
      const response = await fetch(`${API_URL}/get-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({
          roomName,
          participantName: username
        })
      });

      const data = await response.json();

      if (response.status === 401) {
        handleLogout();
        throw new Error("Login expired. Please log in again.");
      }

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

  const handleLogout = () => {
    sessionStorage.removeItem("hostAuthToken");
    setAuthToken("");
    setToken("");
    setServerUrl("");
    setRoom("");
    setUsername("");
    setPassword("");

    if (onLogout) onLogout();
  };

  if (!authToken) {
    return (
      <div style={pageStyle}>
        <div style={panelStyle}>
          <h1>STUDY+ Host Login</h1>
          <p>Login to manage your live classes.</p>

          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              style={inputStyle}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter host username"
              autoComplete="username"
              required
            />

            <label>Password</label>
            <input
              style={inputStyle}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter host password"
              autoComplete="current-password"
              required
            />

            {error && <p style={errorStyle}>{error}</p>}

            <button style={buttonStyle} disabled={loading}>
              {loading ? "Logging in..." : "Host Login"}
            </button>
          </form>

          <button
            onClick={onLogout}
            style={{ ...buttonStyle, background: "#475569", marginTop: "12px" }}
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  if (token && serverUrl) {
    return (
      <div style={{ minHeight: "100vh", background: "#101827", color: "white" }}>
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>STUDY+</h2>
            <p>Live Class: Class {className} - {subject}</p>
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
    <div style={pageStyle}>
      <div style={panelStyle}>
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
          {[
            "Hindi", "English", "Mathematics", "Science",
            "Physics", "Chemistry", "Biology",
            "Accountancy", "Economics", "History",
            "Political Science", "Geography"
          ].map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        {error && <p style={errorStyle}>{error}</p>}

        <button
          onClick={startClass}
          disabled={loading}
          style={buttonStyle}
        >
          {loading ? "Starting..." : "Start Live Class"}
        </button>

        <button
          onClick={handleLogout}
          style={{ ...buttonStyle, background: "#475569", marginTop: "12px" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#101827",
  color: "white",
  padding: "30px",
  boxSizing: "border-box"
};

const panelStyle = {
  maxWidth: "650px",
  margin: "40px auto",
  background: "#1e293b",
  padding: "30px",
  borderRadius: "15px"
};

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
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

const errorStyle = { color: "#f87171" };

const headerStyle = {
  padding: "15px 25px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

export default HostDashboard;
