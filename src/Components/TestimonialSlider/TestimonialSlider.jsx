import React from "react";
import Slider from "react-slick";
import "./TestimonialSlider.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import review1 from '../../assets/review1.webp';
import review2 from '../../assets/review2.webp';
import review3 from '../../assets/review3.webp';
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    image: review1,
    name: "Scarlet tindle",
    role: "product designer",
    review:
      "The results from the use of cutegiz were in me immediately, and they are excellent results! I am happy that I have found the right cream, and what's more, it is completely natural. Well done!",
  },
  {
    image: review2,
    name: "Michael smith",
    role: "product designer",
    review:
      "The results from the use of cutegiz were in me immediately, and they are excellent results! I am happy that I have found the right cream, and what's more, it is completely natural. Well done!",
  },
  {
    image: review3,
    name: "Michael smith",
    role: "product designer",
    review:
      "The results from the use of cutegiz were in me immediately, and they are excellent results! I am happy that I have found the right cream, and what's more, it is completely natural. Well done!",
  },
];

const TestimonialSlider = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="testimonial-container">
      <h2 className="testimonial-title">Customer love</h2>
      <hr />
      <Slider {...settings}>
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-slide">
            <div className="testimonial-card">
                <div className="testi-image">
                    <img src={item.image} alt={item.name} className="testimonial-img" />
                </div>
              <div className="testimonial-content">
                <div className="testimonial-stars">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                </div>
                <p className="testimonial-review">"{item.review}"</p>
                <h4 className="testimonial-name">{item.name}</h4>
                <span className="testimonial-role">{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TestimonialSlider;
