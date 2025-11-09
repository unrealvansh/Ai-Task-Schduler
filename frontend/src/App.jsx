import React, { useState, useEffect } from 'react';

export default function App() {
  // 🧠 State (memory boxes)
  const [tasks, setTasks] = useState([]);        // All tasks
  const [taskName, setTaskName] = useState('');  // Text you're typing

  // 🔄 Load saved tasks when app starts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks')) || [];
    setTasks(saved);
  }, []);

  // 💾 Save tasks every time they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // ➕ Add new task
  const addTask = () => {
    const trimmed = taskName.trim();
    if (!trimmed) return; // skip empty
    setTasks(prev => [...prev, trimmed]);
    setTaskName(''); // clear input
  };

  // ⌨️ Add on Enter key
  const onKeyDown = (e) => {
    if (e.key === 'Enter') addTask();
  };

  // ❌ Delete a task
  const deleteTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        maxWidth: 480,
        margin: '40px auto',
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial',
        padding: 20,
        borderRadius: 12,
        background: '#f9f9f9',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: 20 }}>🧠 My AI Scheduler</h2>

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder='Example: "Study DSA"'
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          onKeyDown={onKeyDown}
          style={{
            flex: 1,
            padding: 10,
            fontSize: 16,
            borderRadius: 6,
            border: '1px solid #ccc',
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: '10px 16px',
            fontSize: 16,
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ marginTop: 20, paddingLeft: 18 }}>
        {tasks.length === 0 ? (
          <li><em>No tasks yet</em></li>
        ) : (
          tasks.map((t, i) => (
            <li
              key={i}
              style={{
                marginBottom: 10,
                background: 'white',
                padding: '8px 10px',
                borderRadius: 6,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}
            >
              {t}
              <button
                onClick={() => deleteTask(i)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ff4d4d',
                  fontSize: 18,
                  cursor: 'pointer',
                }}
              >
                ❌
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
