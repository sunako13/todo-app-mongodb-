const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const morgan = require('morgan');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todoapp';


app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname, 'public')));

mongoose.set('strictQuery', true);
mongoose.connect(MONGO_URI).then(() => {
  console.log('[MongoDB] connected');
}).catch(err => {
  console.error('[MongoDB] connection error:', err.message);
  process.exit(1);
});

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

const Todo = mongoose.model('Todo', todoSchema);


app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// yangi todo qo'shish
app.post('/api/todos', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'title is required' });
    }
    const todo = await Todo.create({ title: title.trim(), completed: false });
    res.status(201).json(todo);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.post('/api/todos/update', async (req, res) => {
  try {
    const { id, completed } = req.body;
    if (!id || typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'id and completed(boolean) required' });
    }
    const updated = await Todo.findByIdAndUpdate(id, { completed }, { new: true });
    if (!updated) return res.status(404).json({ error: 'todo not found' });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.patch('/api/todos/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);
    if (!todo) return res.status(404).json({ error: 'todo not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await Todo.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ error: 'todo not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[Server] running on http://localhost:${PORT}`);
});
