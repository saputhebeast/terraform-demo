const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// CORS middleware for cross-origin requests
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Sample data
const sampleData = {
  message: "Hello from Terraform deployed Node.js backend!",
  timestamp: new Date().toISOString(),
  version: "1.0.0",
  data: [
    { id: 1, name: "Alice", role: "Developer" },
    { id: 2, name: "Bob", role: "Designer" },
    { id: 3, name: "Charlie", role: "Manager" }
  ]
};

// GET endpoint to return sample data
app.get('/api/data', (req, res) => {
  res.json({
    success: true,
    ...sampleData
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    port: PORT 
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Terraform Demo Backend API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      data: '/api/data'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `The requested route ${req.originalUrl} was not found on this server.`
  });
});

// Start server
app.listen(PORT, '0.0.0.0', (err) => {
  if (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
  console.log(`Server running on port ${PORT}`);
  console.log(`Access the API at: http://localhost:${PORT}/api/data`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});
