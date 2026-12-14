const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const APP_VERSION = 'v5.0';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://admin:password@localhost:27017/taskdb?authSource=admin';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}));

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? 'ok' : 'degraded',
    version: APP_VERSION,
    dbConnected: isConnected,
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
  if (!req.body.title) return res.status(400).json({ error: 'Title required' });
  const task = await Task.create({
    title: req.body.title,
    priority: req.body.priority || 'Medium'
  });
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

app.delete('/api/tasks/completed', async (req, res) => {
  const result = await Task.deleteMany({ completed: true });
  res.json({ deletedCount: result.deletedCount });
});

app.delete('/api/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

app.listen(PORT, () => console.log(`Server ${APP_VERSION} running on port ${PORT}`));