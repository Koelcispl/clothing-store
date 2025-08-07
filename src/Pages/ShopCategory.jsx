import React, { useContext } from 'react';
import "../CSS/ShopCategory.css";
import { ShopContext } from '../Context/ShopContext';
import ProductCardAll from "../Components/ProductCard/ProductCardAll";

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <>
      {/* Banner */}
      <div
        className="cont-box"
        style={{
          backgroundImage: `url(${props.banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "600px",
          display: "flex",
          alignItems: "center",
          paddingLeft: "3rem",
        }}
      >
        <h2 className='cat-left' dangerouslySetInnerHTML={{ __html: props.heading }} />
      </div>

      {/* Product Grid */}
      <div className="products-grid">
        {all_product.map((item, index) => {
          if (props.category === "all" || props.category === item.category) {
            return (
              <ProductCardAll key={index} product={item} />
            );
          } else {
            return null;
          }
        })}
      </div>
    </>
  );
};

export default ShopCategory;
