const { v4: uuidv4 } = require("uuid");

// Temporary in-memory DB
let todos = [];

// GET all todos
const getTodos = (req, res) => {
  res.json(todos);
};

// GET todo by ID
const getTodoById = (req, res) => {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
};

// CREATE a new todo
const createTodo = (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const newTodo = {
    id: uuidv4(),
    title,
    description: description || "",
    completed: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
};

// UPDATE a todo
const updateTodo = (req, res) => {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });

  const { title, description, completed } = req.body;
  if (title !== undefined) todo.title = title;
  if (description !== undefined) todo.description = description;
  if (completed !== undefined) todo.completed = completed;

  res.json(todo);
};

// DELETE a todo
const deleteTodo = (req, res) => {
  const index = todos.findIndex((t) => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Todo not found" });

  const deletedTodo = todos.splice(index, 1);
  res.json(deletedTodo[0]);
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
