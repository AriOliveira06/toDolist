import './App.css'
import { useState } from "react";
import { TaskProvider } from "./context/TaskContext";
import TaskInput from './components/TaskImput';
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";

function AppContent() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <TaskInput />
      <Filter setFilter={setFilter} />
      <TaskList filter={filter} />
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