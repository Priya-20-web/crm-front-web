
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    // Temporary demo login only
    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {
      sessionStorage.setItem("crmLoggedIn", "true");

      if (remember) {
        localStorage.setItem("crmRemember", "true");
      }

      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-image-section">
        <div className="login-image-overlay">
          <div className="login-brand">
            <i className="bi bi-grid-1x2-fill"></i>
            <span>CRM PRO</span>
          </div>

          <div className="login-welcome">
            <span className="login-tag">SMART BUSINESS MANAGEMENT</span>
            <h1>Manage Your Business Smarter.</h1>
            <p>
              Manage customers, track leads, organize your team
              and grow your business from one powerful platform.
            </p>
          </div>

          <div className="login-footer">
            © 2026 CRM PRO. All rights reserved.
          </div>
        </div>
      </div>

      <div className="login-form-section">

        <div className="login-card">

          <div className="login-mobile-logo">
            <i className="bi bi-grid-1x2-fill"></i> CRM PRO
          </div>

          <div className="login-heading">
            <span>WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to continue.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="login-input-group">
              <label>Email Address</label>

              <div className="login-input-box">
                <i className="bi bi-envelope"></i>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="login-input-group">
              <label>Password</label>

              <div className="login-input-box">
                <i className="bi bi-lock"></i>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <span className="forgot-password">
                Forgot password?
              </span>
            </div>

            {error && (
              <div className="login-error">
                <i className="bi bi-exclamation-circle"></i>
                {error}
              </div>
            )}

            <button type="submit" className="login-button">
              Sign In <i className="bi bi-arrow-right"></i>
            </button>

          </form>

         
        </div>
      </div>

    </div>
  );
}

export default Login;
