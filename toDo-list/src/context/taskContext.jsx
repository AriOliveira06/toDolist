import { createContext, useContext } from "react";
import { useTasks } from "../hooks/useTask";

const TaskContext = createContext()

export function TaskProvider({ children }) {
    const taskData = useTasks()

    return (
        <TaskContext.Provider value={taskData}>
            {children}
        </TaskContext.Provider>
    )
}

export function useTaskContext() {
    return useContext(TaskContext)
}