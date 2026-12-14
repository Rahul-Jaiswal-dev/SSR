import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";

function getCategories() {
  return Promise.resolve(['Electronics', 'Clothing', 'Books']);
}

// Simulates a slow API call (3 seconds)
function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Laptop', price: '₹75,000' },
        { id: 2, name: 'Headphones', price: '₹4,500' },
      ]);
    }, 3000);
  });
}

(async () => {
    const root = document.getElementById('root');

    if (!root) {
        throw new Error('App hydration root not found');
    }
    const categories = await getCategories();
    const productsPromise = getProducts();
    hydrateRoot(root, <App categories={categories} productsPromise={productsPromise} />);
})();