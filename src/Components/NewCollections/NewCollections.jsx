import React from 'react'
import Slider from "react-slick";
import "./NewCollections.css"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import new_collections from '../../assets/new_collections'
  import { Link } from 'react-router-dom';
  import Item from '../Item/Item'
const NewCollections = () => {
const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  console.log("New Collections Data: ", new_collections);

  return (
    <div className='newcollections' id='collec'>
      <div className='coll-wrapper'>
        <h1 className='newcollections-heading'>New Collections</h1>
        <hr className='newcollections-hr'/>
<Slider {...settings}>
        {new_collections.map((item) => (
          <div key={item.id} className="slider-card">
            <Link to={`/product/${item.id}`}>
            <img src={item.image} alt={item.name} className="slider-image" />
            <p className="slider-name">{item.name}</p>
            <div className="slider-price">
              <span className="new">${item.new_price}</span>
              <span className="old">${item.old_price}</span>
            </div>
            </Link>
          </div>
        ))}
      </Slider>
      <Link to="/all-products" className='button-box'>
      <button className="view-all-btn">View All Products</button>
      </Link>
      </div>
    </div>
  )
}

export default NewCollections