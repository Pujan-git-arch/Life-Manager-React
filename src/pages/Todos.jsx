import React, { useEffect, useState } from "react";

const STORAGE_KEY = "my_todos";

export default function Todo() {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const add = () => {
    if (!text.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: text.trim(), done: false },
    ]);
    setText("");
  };

  // Toggle completion
  const toggle = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  // Remove a todo
  const remove = (id) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));

  // Clear all completed
  const clearCompleted = () =>
    setTodos((prev) => prev.filter((t) => !t.done));

  // Filtering
  const displayed = todos.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="container">
      <div className="card">
        <h2>Todo List</h2>

        {/* Input area */}
        <div className="form-row">
          <input
            className="input"
            placeholder="Add todo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="button" onClick={add}>
            Add
          </button>
        </div>

        {/* Filters */}
        <div style={{ marginBottom: 8 }}>
          <button className="small-btn" onClick={() => setFilter("all")}>
            All
          </button>
          <button className="small-btn" onClick={() => setFilter("active")}>
            Active
          </button>
          <button className="small-btn" onClick={() => setFilter("done")}>
            Completed
          </button>

          <span style={{ marginLeft: 12 }} className="badge">
            {remaining} remaining
          </span>
        </div>

        {/* Todo List */}
        {displayed.length === 0 ? (
          <p>No todos.</p>
        ) : (
          displayed.map((t) => (
            <div
              key={t.id}
              className="flex card"
              style={{
                alignItems: "center",
                marginBottom: 8,
                padding: "8px 12px",
              }}
            >
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
              />

              <div
                style={{
                  flex: 1,
                  marginLeft: 12,
                  textDecoration: t.done ? "line-through" : "none",
                }}
              >
                {t.text}
              </div>

              <button className="small-btn" onClick={() => remove(t.id)}>
                Delete
              </button>
            </div>
          ))
        )}

        {/* Footer buttons */}
        <div style={{ marginTop: 12 }}>
          <button className="small-btn" onClick={clearCompleted}>
            Clear completed
          </button>
          <button className="small-btn" onClick={() => setTodos([])}>
            Clear all
          </button>
        </div>
      </div>
    </div>
  );
}
