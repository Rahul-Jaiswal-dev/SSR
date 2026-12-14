import express from 'express';
import { fileURLToPath } from 'node:url';
import render from './render.jsx';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  render(req, res);
});

app.get('/Client.js', (req, res) => {
  console.log('Serving Client.js');
  res.sendFile(fileURLToPath(new URL('./Client.js', import.meta.url)));
});


app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
