import React, { useState, useContext } from 'react';
import "./Navbar.css";
import logo from "../../assets/Logo.png";
import cart_icon from "../../assets/cart_icon.png";
import { Link, useLocation } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const { getTotalCartItems } = useContext(ShopContext);
  const location = useLocation();
  const path = location.pathname;

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className='navbar'>
      <div className="nav-top">
        <div className="nav-logo">
          <img src={logo} alt="Logo" height="30px" />
        </div>
        <div className="hamburger" onClick={toggleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>

      <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
        <li>
          <Link to="/" style={{ textDecoration: "none", color: "#626262" }} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          {path === "/" && <hr />}
        </li>
        <li>
          <Link to="/shop" style={{ textDecoration: "none", color: "#626262" }} onClick={() => setMenuOpen(false)}>
            Shop
          </Link>
          {path === "/shop" && <hr />}
        </li>
        <li>
          <Link to="/men" style={{ textDecoration: "none", color: "#626262" }} onClick={() => setMenuOpen(false)}>
            Men
          </Link>
          {path === "/men" && <hr />}
        </li>
        <li>
          <Link to="/women" style={{ textDecoration: "none", color: "#626262" }} onClick={() => setMenuOpen(false)}>
            Women
          </Link>
          {path === "/women" && <hr />}
        </li>
        <li>
          <Link to="/kids" style={{ textDecoration: "none", color: "#626262" }} onClick={() => setMenuOpen(false)}>
            Kids
          </Link>
          {path === "/kids" && <hr />}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login"><button>Login</button></Link>
        <div className="nav-cart">
        <Link to="/cart">
        <img src={cart_icon} alt="cart" height="40px" />
        <div className="nav-cart-count">{getTotalCartItems()}</div>
        </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
