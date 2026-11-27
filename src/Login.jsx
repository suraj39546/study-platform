
import { useState } from "react";
import "./Login.css";

function Login({ onBack, onLogin }) {
  const [isSignup, setIsSignup] = useState(false);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    className: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && !form.name.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (isSignup && !/^[0-9]{10}$/.test(form.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (isSignup && !form.className) {
      alert("Please select your class.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    const studentData = {
      name: isSignup ? form.name.trim() : "",
      mobile: isSignup ? form.mobile : "",
      className: isSignup ? form.className : "",
      email: form.email.trim(),
      password: form.password
    };

    onLogin(studentData);
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <button className="login-back" onClick={onBack}>
          ← Back
        </button>

        <h1>STUDY+</h1>

        <p className="login-subtitle">
          {isSignup
            ? "Create your student account"
            : "Welcome back, Student"}
        </p>

        <div className="login-tabs">
          <button
            className={!isSignup ? "active" : ""}
            onClick={() => setIsSignup(false)}
            type="button"
          >
            Login
          </button>

          <button
            className={isSignup ? "active" : ""}
            onClick={() => setIsSignup(true)}
            type="button"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <>
              <label>Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Mobile Number</label>
              <input
                name="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                value={form.mobile}
                onChange={handleChange}
                maxLength="10"
                required
              />

              <label>Select Class</label>
              <select
                name="className"
                value={form.className}
                onChange={handleChange}
                required
              >
                <option value="">Choose your class</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </>
          )}

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Minimum 6 characters"
            value={form.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <button className="login-submit" type="submit">
            {isSignup ? "Create Account" : "Login"}
          </button>

        </form>

        <p className="login-switch">
          {isSignup
            ? "Already have an account?"
            : "New student?"}

          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? " Login" : " Create Account"}
          </button>
        </p>

      </div>
    </div>
  );
}

export default Login;
