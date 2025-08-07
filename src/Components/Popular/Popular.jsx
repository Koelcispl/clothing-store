import React from 'react';
import './Popular.css';
import product_categories from '../../assets/product_categories';
import { Link } from 'react-router-dom';

const Popular = () => {
  return (
    <div className='popular'>
      <h1>Top Categories</h1>
      <hr />
      <div className='popular-item'>
        {product_categories.map((item, i) => (
          <Link key={i} to={`/${item.category}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="category-card">
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Popular;
