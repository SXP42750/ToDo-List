import React, { useState, useEffect } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // Fetch todos on load
  useEffect(() => {
    axios.get("http://localhost:5000/api/todos")
      .then(res => setTodos(res.data))
      .catch(err => console.error("Error fetching todos:", err));
  }, []);

  // Add todo
  const addTodo = (todo) => {
    axios.post("http://localhost:5000/api/todos", todo)
      .then(res => setTodos([...todos, res.data]));
  };

  // Update todo
  const updateTodo = (id, updated) => {
    axios.put(`http://localhost:5000/api/todos/${id}`, updated)
      .then(res => setTodos(todos.map(t => t.id === id ? res.data : t)));
  };

  // Delete todo
  const deleteTodo = (id) => {
    axios.delete(`http://localhost:5000/api/todos/${id}`)
      .then(() => setTodos(todos.filter(t => t.id !== id)));
  };

  return (
    <div className="container">
      <h1>📝 Todo List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} updateTodo={updateTodo} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
