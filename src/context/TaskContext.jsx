import React, { useState, createContext, useContext } from "react";

const TaskContext = createContext();

export function TaskContextProvider({ children }) {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Learn Context API",
      completed: false,
      category: "learning",
    },
    {
      id: 2,
      text: "Compare with Redux",
      completed: true,
      category: "research",
    },
    {
      id: 3,
      text: "Practice state management",
      completed: false,
      category: "practice",
    },
  ]);
  const [filter, setFilter] = useState("all");
  const [nextId, setNextId] = useState(4);

  const addTask = (text, category) => {
    setTasks((prev) => [
      ...prev,
      {
        id: nextId,
        text,
        completed: false,
        category,
      },
    ]);
    setNextId((prev) => prev + 1);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const getFilteredTasks = () => {
    switch (filter) {
      case "active":
        return tasks.filter((task) => !task.completed);
      case "completed":
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  };

  const value = {
    tasks: getFilteredTasks(),
    filter,
    addTask,
    toggleTask,
    deleteTask,
    setFilter,
    stats: {
      total: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
      active: tasks.filter((t) => !t.completed).length,
    },
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context)
    throw new Error("useTaskContext must be used within TaskContextProvider");
  return context;
}
