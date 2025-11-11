const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { initializeDatabase } = require('./config/database');
const apiRouter = require('./api/route.js');

const app = express();
const PORT = process.env.PORT || 4000;

// Initialize database
initializeDatabase();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.send('Lifeline Network Backend Server is running');
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
