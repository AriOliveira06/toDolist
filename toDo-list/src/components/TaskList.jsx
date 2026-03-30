import { useMemo } from "react";
import TaskItem from "./TaskItem";
import { useTaskContext } from "../context/TaskContext";

function TaskList({ filter }) {
  const { tasks, toggleTask, removeTask } = useTaskContext();

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === "done") return task.done;
      if (filter === "pending") return !task.done;
      return true;
    });
  }, [tasks, filter]);

  return (
    <ul>
      {filteredTasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          removeTask={removeTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;