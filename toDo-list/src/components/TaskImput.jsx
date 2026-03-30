import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

function TaskInput() {
  const { addTask } = useTaskContext();
  const [input, setInput] = useState("");

  function handleAdd() {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  }

  return (
    <div className="input-area">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Digite uma tarefa..."
      />
      <button onClick={handleAdd}>Adicionar</button>
    </div>
  );
}

export default TaskInput;