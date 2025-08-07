import React, { useContext, useState } from 'react'
import "./ProductDisplay.css"
import { ShopContext } from '../../Context/ShopContext';
import { FaStar } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const ProductDisplay = (props) => {
  const { product } = props;
  const {addTocart} = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState(null);

  const handleSizeClick = (size) => {
    setSelectedSize(size);
  };

  const navigate = useNavigate();

  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" height="150px" />
          <img src={product.image} alt="" height="150px" />
          <img src={product.image} alt="" height="150px" />
        </div>
        <div className='productdisplay-img'>
          <img className='productdisplay-main-img' src={product.image} alt="" height="300px" />
        </div>
      </div>
      <div className="productdisplay-right">
<h1>{product.name}</h1>
<div className="productdisplay-right-star">
  <FaStar />
  <FaStar />
  <FaStar />
  <FaStar />
  <FaStar />
</div>
<div className="productdisplay-right-prices">
  <div className="productdisplay-right-price-old">
${product.old_price}
  </div>
  <div className="productdisplay-right-price-new">
    ${product.new_price}
  </div>
  </div>
  <div className="productdisplay-right-description">
    {product.description}
  </div>
  <div className='productdisplay-right-size'>
    <h1>Select Size</h1>
    <div className="productdisplay-right-sizes">
{["S", "M", "L", "XL", "XXL"].map((size) => (
              <div
                key={size}
                className={`size-box ${selectedSize === size ? "selected" : ""}`}
                onClick={() => handleSizeClick(size)}
              >
                {size}
    </div>
            ))}
          </div>
        </div>

        <button onClick={() => {
          addTocart(product.id);
          navigate("/cart");
          }}>
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default ProductDisplay