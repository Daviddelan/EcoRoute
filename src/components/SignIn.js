import React, { useState } from "react";
import { auth } from "../firebase"; // Import Firebase auth
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import LogRocket from "logrocket"; // Import LogRocket
import "../SignIn.css";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Sign in the user
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Alert and navigate
      alert("Logged in successfully!");
      navigate("/Dashboard"); // Redirect to Dashboard

      // LogRocket Session Tracking
      LogRocket.identify(user.uid, {
        email: user.email,
        name: user.displayName || "Anonymous User", // Use displayName if available
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-box">
        <h1 className="signin-title">Welcome Back</h1>
        <p className="signin-subtitle">Sign in to your account</p>
        {error && <p className="error">{error}</p>}
        <form className="signin-form" onSubmit={handleSignIn}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="signin-button">Sign In</button>
        </form>
        <div className="signin-links">
          <a href="/forgot-password">Forgot Password?</a>
          <span> | </span>
          <a href="/sign-up">Sign Up</a>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
