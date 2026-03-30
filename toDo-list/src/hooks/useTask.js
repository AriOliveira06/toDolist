import { useState, useEffect, useEffectEvent } from "react";

export function useTasks() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    function addTask(text) {
        setTasks([...tasks, { id: Date.now(), text, done: false }])
    }

    function toggleTask(id) {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, done: !t.done } : t
        ))
    }

    function removeTask(id) {
        setTasks(tasks.filter(t => t.id !== id))
    }

    return { tasks, addTask, toggleTask, removeTask }
}