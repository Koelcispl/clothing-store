import React from 'react'
import "./Footer.css"
import logo from "../../assets/Logo.png";
import instagram_icon from "../../assets/instagram.png"
import facebook_icon from "../../assets/facebook.png"
import whatsapp_icon from "../../assets/whatsapp.png"
import { FaRegMap } from "react-icons/fa";
import { IoMailOutline } from "react-icons/io5";
import { MdOutlineWifiCalling3 } from "react-icons/md";



const Footer = () => {
  return (
    <div className='foot-bg'>
    <div className='footer'>
        <div className="footer-logo">
          <div>
            <img src={logo} alt="Logo" height="15px" />
          </div>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididun.</p>
        <ul className='info-links'>
          <li><FaRegMap />&nbsp; 123 Main street, anytown, cA 12345 - usa.</li>
          <li><IoMailOutline />&nbsp; info@lume.com</li>
          <li><MdOutlineWifiCalling3 />&nbsp; (012) 800 456 789-987</li>
        </ul>
        <div className='footer-social-icon'>
          <div className="footer-icon-container">
            <img src={instagram_icon} alt="" height="25px" />
          </div>
          <div className="footer-icon-container">
            <img src={facebook_icon} alt="" height="25px"  />
          </div>
          <div className="footer-icon-container">
            <img src={whatsapp_icon} alt=""  height="25px" />
          </div>
        </div>
        </div>
        <ul className='footer-links'>
          <h3>Quick Links</h3>
          <li>My Account</li>
          <li>Cart</li>
          <li>Privacy Policy</li>
        </ul>
        <ul className='footer-links2'>
          <h3>Information</h3>
          <li>About Us</li>
          <li>Terms & Conditions</li>
          <li>Privacy Policy</li>
        </ul>
        <div className='newsletter'>
          <h3>Join our newsletter now</h3>
          <p>Get E-mail updates about our latest shop and special offers.</p>
          <div>
            <input type='email' placeholder='Your Email id'/>
            <button>Subscribe</button>
        </div>
        </div>
    </div>
    <div className="footer-copyright">
       <hr/>
       <p>Copyright @ 2025 - All Right Reserved</p>
    </div>
   </div>
  )
}

export default Footer