import './App.css'
import { useState } from 'react'
import { TaskProvider, useTaskContext } from './context/taskContext'

function AppContent() {
  const { tasks, addTask, toggleTask, removeTask } = useTaskContext();
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.done;
    if (filter === "pending") return !task.done;
    return true;
  });

  function handleAdd() {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  }

  return (
    <div className='container'>
      <h1>To-Do List</h1>

      <div className="input-area">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button onClick={handleAdd}>Adicionar</button>
      </div>

      <div className='filters'>
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("done")}>Concluídas</button>
        <button onClick={() => setFilter("pending")}>Pendentes</button>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.done ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {task.text}
            </span>
            <button onClick={() => removeTask(task.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}