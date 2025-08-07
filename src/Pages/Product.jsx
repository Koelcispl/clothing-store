import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = all_product.find((e) => e.id === parseInt(productId));
    setProduct(foundProduct);
  }, [productId, all_product]);

  if (!product) return <div style={{ padding: '50px' }}>Loading...</div>;

  return (
    <div style={{ padding: '50px' }}>
      <ProductDisplay product={product} />
    </div>
  );
};

export default Product;
