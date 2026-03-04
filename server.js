// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let temperatureData = []; // Stocke les données temporairement

app.post('/temperature', (req, res) => {
  const { temperature, humidity } = req.body;
  const timestamp = new Date();
  temperatureData.push({ timestamp, temperature, humidity });

  // Limiter la taille du tableau
  if (temperatureData.length > 100) temperatureData.shift();

  res.send({ status: 'ok' });
});

app.get('/temperature', (req, res) => {
  res.send(temperatureData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));