
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const existingResponse = await fetch(
        `http://localhost:3001/users?email=${encodeURIComponent(email)}`
      );

      if (!existingResponse.ok) {
        throw new Error("Unable to connect to the database.");
      }

      const existingUsers = await existingResponse.json();

      if (existingUsers.some((user) => user.email === email)) {
        setError("An account with this email already exists.");
        return;
      }

      const createResponse = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      if (!createResponse.ok) {
        throw new Error("Account creation failed.");
      }

      navigate("/login");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-content">
          <span className="auth-eyebrow">JOIN THE COLLECTION</span>
          <h1>
            Your time.
            <br />
            <span>Your statement.</span>
          </h1>
          <p>
            Create your account and explore a world
            of timeless luxury and refined design.
          </p>
        </div>

        <div className="auth-visual-bottom">
          <span>7MINS</span>
          <span>TIME. REDEFINED.</span>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-card">
          <Link to="/" className="auth-logo">
            <img src="/logo.png" alt="7MINS" />
          </Link>

          <span className="auth-eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-description">
            Become part of the 7MINS experience.
          </p>

          <form onSubmit={handleSignup} className="auth-form">
            <label htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />

            <label htmlFor="signup-confirm">Confirm password</label>
            <input
              id="signup-confirm"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <div className="auth-legal">
            By creating an account, you agree to the 7MINS Terms & Privacy Policy.
          </div>
        </div>
      </section>
    </main>
  );
}

export default Signup;
