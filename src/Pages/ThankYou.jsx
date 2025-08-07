// src/Pages/ThankYou.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../CSS/ThankYou.css";

const ThankYou = () => {
  return (
    <div className="thankyou-container">
      <h1>Thank you for placing your order!</h1>
      <p>Your order has been received and is being processed.</p>
      <Link to="/" className="home-link">Back to Home</Link>
    </div>
  );
};

export default ThankYou;
