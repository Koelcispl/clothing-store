import React from 'react'
import "./AboutUs.css"
import about from "../../assets/about.webp"
import arrow_icon from "../../assets/arrow_icon.png"

const AboutUs = () => {
  return (
    <div className='about-sec'>
        <div className='about-left'>
            <img src={about} alt=""/>
        </div>
        <div className='about-right'>
            <p>About us</p>
            <h2>Express yourself <br/> through fashion</h2>
            <p className='para'>Therefore, our aim is to support people in expressing their personality freely through fashion. Our passionate 
                Fashion team empowers our customers to use fashion as expression by inspiring them with a diverse range of brands 
                and styles.</p>
            <a href='#collec' className="hero-latest-btn">
                <div>Latest Collection</div>
                    <img src={arrow_icon} alt="" height="30px"/>
            </a>
        </div>
    </div>
  )
}

export default AboutUs