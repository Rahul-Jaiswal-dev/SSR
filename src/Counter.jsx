import React, { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
//   Client.js:5548 Uncaught Error: Hydration failed because the server rendered text didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:
// - A server/client branch `if (typeof window !== 'undefined')`.
// - Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
// - Date formatting in a user's locale which doesn't match the server.
// - External changing data without sending a snapshot of it along with the HTML.
  const date = Date.now();
  return (
    <>
      <p>Counter: {count}</p>
      <p>Date: {date}</p>
      <button onClick={() => setCount((current) => current + 1)}>
        Increment
      </button>
    </>
  );
}
