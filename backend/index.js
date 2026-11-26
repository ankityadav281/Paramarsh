const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initDatabase, isDatabaseConfigured } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const assistantRoutes = require('./routes/assistantRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ensure database tables are initialized lazily in serverless environments
async function ensureDatabase(req, res, next) {
  if (isDatabaseConfigured()) {
    await initDatabase();
  }
  next();
}

// Routes
app.use('/api/auth', ensureDatabase, authRoutes);
app.use('/api/assistant', assistantRoutes);

// Health check endpoints
const healthHandler = (req, res) => {
  res.json({
    status: 'ok',
    message: 'Paramarsh Backend Server is healthy',
    database: isDatabaseConfigured() ? 'MySQL (configured)' : 'In-memory fallback (DB_HOST not set)'
  });
};

app.get('/health', healthHandler);
app.get('/api/health', healthHandler);

// Start server locally; Vercel imports the Express app directly
if (require.main === module) {
  app.listen(PORT, async () => {
    console.log(`🚀 Paramarsh server running on http://localhost:${PORT}`);
    await initDatabase();
  });
}

module.exports = app;
