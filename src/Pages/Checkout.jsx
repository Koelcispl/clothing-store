import React, { useState, useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import "../CSS/Checkout.css";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cartItems, all_product, getTotalCartAmount } = useContext(ShopContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    payment: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) errs.email = "Valid email required";
    if (!form.address.trim()) errs.address = "Address required";
    if (!form.phone.match(/^\d{10}$/)) errs.phone = "10‑digit phone required";
    if (!form.payment) errs.payment = "Select payment method";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Build summary items
  const summaryItems = all_product.filter((p) => cartItems[p.id] > 0);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();
  if (validate()) {
    setSubmitted(true);
    // Optional: delay to simulate order processing
    setTimeout(() => {
      navigate("/thankyou");
    }, 1000);
  }
};

  return (
    <div className="checkout-page">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h2>Shipping Details</h2>
        {["name", "email", "address", "phone"].map((field, idx) => (
          <div className="form-group" key={idx}>
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            {field === "address" ? (
              <textarea name={field} value={form[field]} onChange={handleChange} />
            ) : (
              <input
                type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                name={field}
                value={form[field]}
                onChange={handleChange}
              />
            )}
            {errors[field] && <small className="error">{errors[field]}</small>}
          </div>
        ))}

        <div className="form-group">
          <label>Payment Method</label>
          <select name="payment" value={form.payment} onChange={handleChange}>
            <option value="">Select</option>
            <option value="cod">Cash on Delivery</option>
            <option value="card">Credit/Debit Card</option>
            <option value="upi">UPI</option>
          </select>
          {errors.payment && <small className="error">{errors.payment}</small>}
        </div>

        <button type="submit" className="place-order-btn">
          Place Order
        </button>
        {submitted && (
          <div className="success-msg">Your order has been placed successfully!</div>
        )}
      </form>

      <aside className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-list">
          {summaryItems.map((p) => (
            <div className="summary-item" key={p.id}>
              <span>{p.name} × {cartItems[p.id]}</span>
              <span>${(p.new_price * cartItems[p.id]).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="summary-total">
          <span>Total</span>
          <span>${getTotalCartAmount().toFixed(2)}</span>
        </div>
      </aside>
    </div>
  );
};

export default Checkout;
