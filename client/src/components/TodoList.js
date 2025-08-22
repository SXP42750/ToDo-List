import React, { useState } from "react";

function TodoList({ todos, updateTodo, deleteTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDesc(todo.description);
  };

  const saveEdit = (id) => {
    updateTodo(id, { title: editTitle, description: editDesc });
    setEditingId(null);
  };

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className="todo-item">
          {editingId === todo.id ? (
            <>
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
              <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
              <div className="btn-group">
                <button onClick={() => saveEdit(todo.id)}>💾</button>
                <button onClick={() => setEditingId(null)}>❌</button>
              </div>
            </>
          ) : (
            <>
              <span>
                <strong>{todo.title}</strong> - {todo.description}
              </span>
              <div className="btn-group">
                <button onClick={() => startEdit(todo)}>✏️</button>
                <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
