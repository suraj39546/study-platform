
import { useState } from "react";
import MyClasses from "./MyClasses";
import LiveClasses from "./LiveClasses";
import "./Dashboard.css";

function Dashboard({ onLogout, student }) {
  const [view, setView] = useState("dashboard");
  const [photo, setPhoto] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: student?.name || "Student",
    mobile: student?.mobile || "",
    email: student?.email || "",
    className: student?.className || ""
  });

  const [savedProfile, setSavedProfile] = useState({
    name: student?.name || "Student",
    mobile: student?.mobile || "",
    email: student?.email || "",
    className: student?.className || ""
  });

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
      }

      setPhoto(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (
      profile.mobile &&
      !/^[0-9]{10}$/.test(profile.mobile)
    ) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    setSavedProfile({ ...profile });
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setProfile({ ...savedProfile });
    setIsEditing(false);
  };

  if (view === "classes") {
    return (
      <MyClasses
        onBack={() => setView("dashboard")}
      />
    );
  }

  if (view === "live") {
    return (
      <LiveClasses
        onBack={() => setView("dashboard")}
        student={profile}
      />
    );
  }

  return (
    <div className="dashboard">

      <nav className="dashboard-nav">
        <h2>STUDY<span>+</span></h2>
        <button onClick={onLogout}>Logout</button>
      </nav>

      {view === "profile" ? (

        <div className="profile-page">

          <button
            className="class-back-btn"
            onClick={() => {
              handleCancel();
              setView("dashboard");
            }}
          >
            ← Back to Dashboard
          </button>

          <div className="profile-card">

            <h1>My Profile</h1>
            <p>Manage your student information.</p>

            <div className="profile-photo-section">

              {photo ? (
                <img
                  src={photo}
                  alt="Profile"
                  className="profile-photo"
                />
              ) : (
                <div className="profile-photo profile-placeholder">
                  {profile.name.charAt(0).toUpperCase()}
                </div>
              )}

              <label className="photo-upload">
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  hidden
                />
              </label>

            </div>

            <form
              className="profile-form"
              onSubmit={handleSave}
            >

              <label>Full Name</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />

              <label>Mobile Number</label>
              <input
                name="mobile"
                type="tel"
                maxLength="10"
                value={profile.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
                disabled={!isEditing}
              />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
              />

              <label>Select Class</label>
              <select
                name="className"
                value={profile.className}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Select Class</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>

              {isEditing ? (

                <div className="profile-actions">

                  <button
                    className="profile-save-btn"
                    type="submit"
                  >
                    Save Profile
                  </button>

                  <button
                    className="profile-save-btn"
                    type="button"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>

                </div>

              ) : (

                <button
                  className="profile-save-btn"
                  type="button"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>

              )}

            </form>
          </div>
        </div>

      ) : (

        <div className="dashboard-content">

          <h1>Welcome, {profile.name}!</h1>
          <p>Your learning journey starts here.</p>

          <div className="dashboard-grid">

            <div
              className="dashboard-card"
              onClick={() => setView("classes")}
              style={{ cursor: "pointer" }}
            >
              <h3>My Classes</h3>
              <p>Explore your class materials.</p>
            </div>

            <div
              className="dashboard-card"
              onClick={() => setView("live")}
              style={{ cursor: "pointer" }}
            >
              <h3>Live Classes</h3>
              <p>Join your online classes.</p>
            </div>

            <div className="dashboard-card">
              <h3>Recorded Classes</h3>
              <p>Watch previous lectures.</p>
            </div>

            <div className="dashboard-card">
              <h3>Chapter-wise Notes</h3>
              <p>Read notes and important questions.</p>
            </div>

            <div className="dashboard-card">
              <h3>Practice Tests</h3>
              <p>Test your preparation.</p>
            </div>

            <div
              className="dashboard-card"
              onClick={() => setView("profile")}
              style={{ cursor: "pointer" }}
            >
              <h3>My Profile</h3>
              <p>Manage your student profile and photo.</p>
            </div>

          </div>
        </div>

      )}

    </div>
  );
}

export default Dashboard;
