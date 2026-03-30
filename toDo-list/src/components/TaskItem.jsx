import React from "react";

function TaskItem({ task, toggleTask, removeTask }) {
  return (
    <li>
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
  );
}

export default React.memo(TaskItem);