import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import App from './App.jsx';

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

export default async function render(req, res) {
  // Await fast critical data, but pass slow data as an unresolved promise
  const categories = await getCategories();
  const productsPromise = getProducts();
  // for streaming
  const { pipe } = renderToPipeableStream(
    <html>
      <head>
        <title>SSR Streaming E-Commerce</title>
      </head>
      <body>
        <div id="root">
          <App categories={categories} productsPromise={productsPromise} />
          </div>
          </body>
          </html>,
    {
      //  onShellReady is a callback provided by React's renderToPipeableStream() API.
      // It is called when React has finished rendering the initial HTML shell,
      //  meaning the parts of the application that don't need to wait for suspended
      //   content are ready to be streamed to the browser.
      onShellReady() {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        // React starts streaming HTML to the HTTP response.
        pipe(res);
      },
      bootstrapScripts: ["/Client.js"],
      onError(err) {
        console.error(err);
      },
    }
  );
}
