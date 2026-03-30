import { createContext, useContext } from "react";
import { useTasks } from "../hooks/useTasks";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const value = useTasks();

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  return useContext(TaskContext);
}