import React from 'react'
import "./Hero.css"
import arrow_icon from "../../assets/arrow_icon.png"
const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
<h2>Sale upto 40% off!</h2>
       
        <p>Discover Your<br/> Unique Style</p>
        <a href='#collec' className="hero-latest-btn hd-btn">
            <div>Latest Collection</div>
            <img src={arrow_icon} alt="" height="30px"/>
        </a>
        </div>
        
        {/* <div className="hero-right">
  <img src={men} alt="" height="400px" />
        </div> */}
    </div>
  )
}

export default Hero