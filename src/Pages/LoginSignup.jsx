import React, { useState } from "react";
import "../CSS/LoginSignup.css";

const LoginSignup = () => {
  const [isSignup, setIsSignup] = useState(true);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>{isSignup ? "Create Account" : "Log In"}</h1>

        <form className="auth-form">
          {isSignup && (
            <input type="text" placeholder="Your Name" name="name" />
          )}
          <input type="email" placeholder="Email Address" name="email" />
          <input
            type="password"
            placeholder="Password"
            name="password"
            autoComplete="current-password"
          />

          {isSignup && (
            <div className="auth-agree">
              <input type="checkbox" id="agree" />
              <label htmlFor="agree">
                I agree with terms of use & privacy policy.
              </label>
            </div>
          )}

          <button type="submit" className="auth-btn">
            {isSignup ? "Continue" : "Log In"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New here?"}{" "}
          <span onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Log in" : "Sign up"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
