import React from 'react';

export default function ProductGrid({ resource }) {
 // cant use await as we are not using rsc framework here
  const products = React.use(resource);
  console.log(products);
  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>{product.price}</p>
        </div>
      ))}
    </div>
  );
}
