import React, { useContext } from 'react';
import './CartItems.css';
import remove_icon from '../../assets/remove.webp';
import { ShopContext } from '../../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

  const navigate = useNavigate();

  return (
    <div className="cartItems">
      <h1 className="cartItems-title">Shopping Cart</h1>

      <div className="cartItems-header">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      <hr />

      {all_product.map((item) => {
        if (cartItems[item.id] > 0) {
          return (
            <div className="cartItems-row" key={item.id}>
              <img src={item.image} alt="" className="cartItems-img" />
              <p>{item.name}</p>
              <p>${item.new_price}</p>
              <div className="cartItems-quantity">{cartItems[item.id]}</div>
              <p>${item.new_price * cartItems[item.id]}</p>
              <img
                src={remove_icon}
                alt="Remove"
                className="cartItems-remove"
                onClick={() => removeFromCart(item.id)}
              />
            </div>
          );
        }
        return null;
      })}

      <hr />

      <div className="cartItems-bottom">
        <div className="cartItems-totalbox">
          <h2>Cart Totals</h2>
          <div className="cartItems-line">
            <span>Subtotal</span>
            <span>${getTotalCartAmount()}</span>
          </div>
          <div className="cartItems-line">
            <span>Shipping Fee</span>
            <span>Free</span>
          </div>
          <div className="cartItems-line total">
            <span>Total</span>
            <span>${getTotalCartAmount()}</span>
          </div>
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </div>

        <div className="cartItems-promo">
          <p>If you have a promo code, enter it here:</p>
          <div className="cartItems-promobox">
            <input type="text" placeholder="Promo code" />
            <button>Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
