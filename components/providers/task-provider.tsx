import { ITaskProps } from "@/types/task.type";
import React, { createContext, ReactNode, useContext, useState } from "react";

export interface ITaskContextProps {
  tasks: ITaskProps[];
  addTask: (task: ITaskProps) => void;
  updateTask: (id: string, task: Partial<ITaskProps>) => void;
  deleteTask: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
}

const TaskContext = createContext<ITaskContextProps | undefined>(undefined);

// Custom hook to use the TaskContext
export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};

export default function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<ITaskProps[]>([
    {
      id: "1",
      title: "Welcome to Task Manager",
      description: "This is your first task. Try marking it as complete!",
      completed: false,
      priority: "medium",
      createdAt: new Date(),
      tags: ["sample"],
    },
    {
      id: "2",
      title: "Learn React Native",
      description: "Build amazing mobile apps with React Native and NativeWind",
      completed: false,
      priority: "high",
      createdAt: new Date(),
      tags: ["learning", "development"],
    },
  ]);

  const addTask = (taskData: ITaskProps) => {
    setTasks((prev) => [taskData, ...prev]);
  };

  const updateTask = (id: string, updatedData: Partial<ITaskProps>) => {
    // Update task by mapping through the tasks and updating the one with the given id
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updatedData } : task)));
  };

  const deleteTask = (id: string) => {
    // Delete task by filtering out the task with the given id
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTaskComplete = (id: string) => {
    // Toggle the completed status of the task with the given id
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskComplete,
      }}>
      {children}
    </TaskContext.Provider>
  );
}
