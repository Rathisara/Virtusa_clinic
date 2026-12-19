const express = require('express');
const cors = require('cors');
const environment = require('./config/environment');

const app = express();

app.use(
  cors({
    origin: environment.clientUrl,
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    environment: environment.nodeEnv,
  });
});

module.exports = app;
