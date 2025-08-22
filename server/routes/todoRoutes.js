const express = require("express");
const router = express.Router();
const {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
} = require("../controllers/todoControllers");

// Routes
router.get("/", getTodos);          // GET all todos
router.get("/:id", getTodoById);    // GET todo by id
router.post("/", createTodo);       // CREATE new todo
router.put("/:id", updateTodo);     // UPDATE todo
router.delete("/:id", deleteTodo);  // DELETE todo

module.exports = router;
