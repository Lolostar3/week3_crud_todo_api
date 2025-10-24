require('dotenv').config()
const express = require('express');
const app = express();
app.use(express.json());

let todos =[
   {id:1, task:'Learn Node.js', completed:false},
   {id:2, task:'Build CRUD API', completed:false},
];

app.get('/todos', (req, res) => {
   res.status(200).json(todos);
});

app.post('/todos', (req, res) => {
const { task, completed = false } = req.body;
  // Validation: require "task"
  if (!task || typeof task !== 'string' || task.trim() === '') {
    return res.status(400).json({ message: 'Task is required and must be a non-empty string.' });
  }
  const newTodo = {
    id: todos.length ? todos[todos.length - 1].id + 1 : 1,
    task: task.trim(),
    completed,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.patch('/todos/:id', (req, res) => {
   const todo = todos.find((t) => t.id === parseInt(req.params.id));
   if (!todo) return res.status(404).json({message : 'Todo not found'});
   Object.assign(todo, req.body);
   res.status(200).json(todo);
   });

   app.delete('/todos/:id', (req, res) => {
      const id = parseInt(req.params.id);
      const initialLength = todos.length;
      todos = todos.filter((t) => t.id !== id);
      if (todos.length === initialLength) 
          return res.status(404).json({ message: 'Todo not found' });
      res.status(204).send();
   });

// ✅Get active todos
   app.get('/todos/active', (req, res) => {
      const completed = todos.filter((t) => t.completed);
      res.status(200).json(completed);
  });
  
  app.get('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.status(200).json(todo);
});


app.use((err, req, res, next) => {
   res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});
