const express = require('express');
const app = express();

app.use(express.json());

// In-memory storage
let tasks = [];
let nextId = 1;

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Task API' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// GET all tasks
app.get('/tasks', (req, res) => {
  res.status(200).json({
    success: true,
    data: tasks
  });
});

// POST new task
app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
  
  if (!title) {
    return res.status(400).json({
      success: false,
      error: 'Title is required'
    });
  }
  
  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    completed: false,
    createdAt: new Date()
  };
  
  tasks.push(newTask);
  
  res.status(201).json({
    success: true,
    data: newTask
  });
});

// Export app for testing
module.exports = app;

// Start server only if not in test environment
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  const server = app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
  
  // Graceful shutdown
  process.on('SIGTERM', () => {
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  });
}