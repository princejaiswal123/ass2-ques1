const { readTodos, writeTodos } = require('../models/todosModel');

let nextId = 1;
      const initNextId = () => {
  const todos = readTodos();
  nextId = todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1;
};
initNextId();
exports.getAll = (req, res) => {
  res.json(readTodos());
}
exports.create = (req, res) => {
  const { title, completed = false } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

    const todos = readTodos();
  const newTodo = { id: nextId++, title, completed };
  todos.push(newTodo)
  writeTodos(todos)
  res.status(201).json(newTodo);
};

exports.update = (req, res) => {
  const id = parseInt(req.params.id);
  const todos = readTodos();
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Not found' });

  Object.assign(todo, req.body);
  writeTodos(todos);
  res.json(todo);
};
exports.remove = (req, res) => {
  const id = parseInt(req.params.id);
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Not found' });

  todos.splice(index, 1);
  writeTodos(todos);
  res.status(204).end();
}
     exports.search = (req, res) => {
  const q = req.query.q?.toLowerCase() || '';
  const results = readTodos().filter(t => t.title.toLowerCase().includes(q));
  res.json(results)
}