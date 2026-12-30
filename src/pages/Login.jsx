
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3001/users?email=${encodeURIComponent(email)}`
      );

      if (!response.ok) {
        throw new Error("Unable to connect to the database.");
      }

      const users = await response.json();

      const user = users.find(
        (item) => item.email === email && item.password === password
      );

      if (!user) {
        setError("Invalid email or password.");
        return;
      }

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          id: user.id,
          name: user.name,
          email: user.email,
        })
      );

      navigate("/home");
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
          <span className="auth-eyebrow">THE ART OF TIME</span>
          <h1>
            Every second
            <br />
            <span>is timeless.</span>
          </h1>
          <p>
            Discover precision, elegance, and craftsmanship
            made for those who value every moment.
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

          <span className="auth-eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="auth-description">
            Enter your credentials to continue.
          </p>

          <form onSubmit={handleLogin} className="auth-form">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Create account</Link>
          </p>

          <div className="auth-legal">
            By continuing, you agree to the 7MINS Terms & Privacy Policy.
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
