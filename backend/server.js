const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'todos.json');

app.use(cors());
app.use(express.json());

// Initialize data file
const initDataFile = async () => {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify([]));
  }
};

// Helper functions
const readTodos = async () => {
  const data = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(data);
};

const writeTodos = async (todos) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2));
};

const validateTodo = (todo) => {
  if (!todo.title || typeof todo.title !== 'string') {
    return 'Title is required and must be a string';
  }
  if (todo.completed !== undefined && typeof todo.completed !== 'boolean') {
    return 'Completed must be a boolean';
  }
  return null;
};

// Routes
app.get('/todos', async (req, res) => {
  try {
    const todos = await readTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

app.post('/todos', async (req, res) => {
  try {
    const validation = validateTodo(req.body);
    if (validation) {
      return res.status(400).json({ error: validation });
    }

    const todos = await readTodos();
    const newTodo = {
      id: Date.now(),
      title: req.body.title,
      completed: req.body.completed || false,
      createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    await writeTodos(todos);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

app.put('/todos/:id', async (req, res) => {
  try {
    const validation = validateTodo(req.body);
    if (validation) {
      return res.status(400).json({ error: validation });
    }

    const todos = await readTodos();
    const todoIndex = todos.findIndex(t => t.id === parseInt(req.params.id));
    
    if (todoIndex === -1) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    
    todos[todoIndex] = {
      ...todos[todoIndex],
      title: req.body.title,
      completed: req.body.completed !== undefined ? req.body.completed : todos[todoIndex].completed,
      updatedAt: new Date().toISOString()
    };
    
    await writeTodos(todos);
    res.json(todos[todoIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

app.delete('/todos/:id', async (req, res) => {
  try {
    const todos = await readTodos();
    const todoIndex = todos.findIndex(t => t.id === parseInt(req.params.id));
    
    if (todoIndex === -1) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    
    todos.splice(todoIndex, 1);
    await writeTodos(todos);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// Start server
initDataFile().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});