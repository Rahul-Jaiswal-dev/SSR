import React, { Suspense } from 'react';
import ProductGrid from './ProductGrid.jsx';
import Counter from './Counter.jsx';

export default function App({ categories, productsPromise }) {
  return (
    <>
        <header>
          <h1>Store Header</h1>
        </header>
          <Counter />
        <section>
          <h2>Categories</h2>
          <ul>
            {categories.map((cat) => (
              <li key={cat}>{cat}</li>
            ))}
          </ul>
        </section>

        <main>
          <h2>Products</h2>
          {/*
          Lets you display a fallback until its children have finished loading. 
          */}
          <Suspense fallback={<div>Loading products...</div>}>
            <ProductGrid resource={productsPromise} />
          </Suspense>
        </main>

        <footer>
          <p>Store Footer</p>
        </footer>
    </>
  );
}
