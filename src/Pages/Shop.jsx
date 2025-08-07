import React from 'react'
import Hero from '../Components/Hero/Hero'
import AboutUs from '../Components/AboutUs/AboutUs'
import Popular from '../Components/popular/Popular'
import Offers from '../Components/Offers/Offers'
import NewCollections from "../Components/NewCollections/NewCollections"
import News from '../Components/News/news'
import Benefit from '../Components/Benefit/Benefit'
import Footer from '../Components/Footer/Footer'
import TestimonialSlider from '../Components/TestimonialSlider/TestimonialSlider'


const Shop = () => {
  return (
    <div>
      <Hero/>
      <AboutUs/>
      <Popular/>
      {/* <Offers/> */}
      <NewCollections/>
      <News/>
      <TestimonialSlider/>
      <Benefit/> 
      
    </div>
  )
}

export default Shop