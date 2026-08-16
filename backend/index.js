const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initDatabase } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const assistantRoutes = require('./routes/assistantRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/assistant', assistantRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Paramarsh Backend Server is healthy',
    database: 'MySQL (paramarsh_db)'
  });
});

// Start server & initialize database
app.listen(PORT, async () => {
  console.log(`🚀 Paramarsh server running on http://localhost:${PORT}`);
  await initDatabase();
});
