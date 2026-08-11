export type TaskStatus = "To Do" | "Doing" | "Completed" | "On Hold";

export type TaskPriority = "No Priority" | "Urgent" | "High" | "Medium" | "Low";

export type ThemeMode = "light" | "dark";

export type ColorMode = "amber" | "blue" | "pink" | "rose" | "emerald" | "black";

export interface User {
  _id: string;
  name: string;
  email: string;
  username: string;
  title?: string;
  avatar?: string;
  isGuest: boolean;
  theme: ThemeMode;
  colorMode: ColorMode;
  createdAt?: string;
  updatedAt?: string;
}

export interface Subtask {
  _id: string;
  title: string;
  completed: boolean;
}

export interface Comment {
  _id: string;
  userId: User | string;
  content: string;
  createdAt: string;
}

export interface TaskActivity {
  _id: string;
  userId: User | string;
  action: string;
  timestamp: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  projectId?: Project | string;
  members?: User[] | string[];
  reporter?: User | string;
  labels?: string[];
  subtasks?: Subtask[];
  comments?: Comment[];
  updates?: TaskActivity[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Project {
  _id: string;
  name: string;
  description?: string;
  priority: TaskPriority;
  status: "Active" | "Completed" | "On Hold";
  lead?: User | string;
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
}
