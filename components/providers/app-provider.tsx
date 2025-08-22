import React, { ReactNode } from "react";
import TaskProvider from "./task-provider";

// AppProvider holds all the context providers for the application
export default function AppProvider({ children }: { children: ReactNode }) {
  return <TaskProvider>{children}</TaskProvider>;
}
