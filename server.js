const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://admin:password@localhost:27017/taskdb?authSource=admin';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Schema
const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
}));

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// API Routes
app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
  if (!req.body.title) return res.status(400).json({ error: 'Title required' });
  const task = await Task.create({ title: req.body.title });
  res.status(201).json(task);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));