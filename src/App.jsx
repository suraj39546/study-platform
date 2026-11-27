
import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import HostDashboard from "./HostDashboard";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [student, setStudent] = useState(null);
  const [showHost, setShowHost] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStudent(null);
    setShowLogin(false);
    setShowHost(false);
  };

  if (showHost) {
    return <HostDashboard onLogout={handleLogout} />;
  }

  if (isLoggedIn) {
    return (
      <Dashboard
        onLogout={handleLogout}
        student={student}
      />
    );
  }

  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onLogin={(formData) => {
          setStudent(formData);
          setIsLoggedIn(true);
        }}
      />
    );
  }

  return (
    <div className="study-app">
      <nav className="navbar">
        <div className="brand">STUDY<span>+</span></div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#classes">Classes</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
        </div>

        <div>
          <button
            className="login-btn"
            onClick={() => setShowLogin(true)}
          >
            Student Login
          </button>

          <button
            className="login-btn"
            style={{ marginLeft: "10px" }}
            onClick={() => setShowHost(true)}
          >
            Host Access
          </button>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR FUTURE STARTS HERE</p>

          <h1>
            Learn Better.<br />
            <span>Achieve More.</span>
          </h1>

          <p className="hero-text">
            Quality education for Bihar Board students.
            Learn from anywhere, anytime with live classes,
            recorded lectures and chapter-wise notes.
          </p>

          <button
            className="start-btn"
            onClick={() => setShowLogin(true)}
          >
            Start Learning →
          </button>
        </div>

        <div className="hero-card">
          <div className="book-icon">📚</div>
          <h2>Welcome to Study+</h2>
          <p>Your learning journey begins here.</p>

          <div className="stats">
            <div>
              <strong>9–12</strong>
              <small>Classes</small>
            </div>

            <div>
              <strong>PCM</strong>
              <small>Science</small>
            </div>

            <div>
              <strong>24/7</strong>
              <small>Learning</small>
            </div>
          </div>
        </div>
      </section>

      <section className="classes-section" id="classes">
        <p className="tagline">CHOOSE YOUR CLASS</p>
        <h2>Start Your Learning Journey</h2>
        <p>Select your class to explore study materials.</p>

        <div className="class-grid">
          {[9, 10, 11, 12].map((item) => (
            <div className="class-card" key={item}>
              <div className="class-number">{item}</div>
              <h3>Class {item}</h3>
              <p>Bihar Board Study Materials</p>

              <button onClick={() => setShowLogin(true)}>
                Explore →
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="features-section" id="courses">
        <p className="tagline">LEARN YOUR WAY</p>
        <h2>Everything You Need</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Live Classes</h3>
            <p>Attend online classes with teachers.</p>
          </div>

          <div className="feature-card">
            <h3>Recorded Classes</h3>
            <p>Watch lectures anytime, anywhere.</p>
          </div>

          <div className="feature-card">
            <h3>Chapter-wise Notes</h3>
            <p>Study important notes and questions.</p>
          </div>

          <div className="feature-card">
            <h3>Practice Tests</h3>
            <p>Test your knowledge and improve.</p>
          </div>
        </div>
      </section>

      <footer id="about">
        <h2>STUDY+</h2>
        <p>Education for Everyone. Success for Every Student.</p>
        <small>© 2026 Study Platform. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
