const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

function getAuthToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("ablespace_token");
  }
  return null;
}

export function setAuthToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("ablespace_token", token);
  }
}

export function clearAuthToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("ablespace_token");
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.message || `API Error: ${response.status} ${response.statusText}`;
    throw new Error(Array.isArray(errorMessage) ? errorMessage.join(", ") : errorMessage);
  }

  return response.json();
}

export const api = {
  // Auth
  guestLogin: () => request<{ token: string; user: any }>("/auth/guest", { method: "POST" }),
  getMe: () => request<any>("/auth/me"),

  // Users / Profile
  updateProfile: (data: any) => request<any>("/users/profile", { method: "PATCH", body: JSON.stringify(data) }),

  // Tasks
  getTasks: (params?: Record<string, string>) => {
    const queryString = params ? "?" + new URLSearchParams(params).toString() : "";
    return request<any[]>(`/tasks${queryString}`);
  },
  getTaskById: (id: string) => request<any>(`/tasks/${id}`),
  createTask: (data: any) => request<any>("/tasks", { method: "POST", body: JSON.stringify(data) }),
  updateTask: (id: string, data: any) => request<any>(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  deleteTask: (id: string) => request<any>(`/tasks/${id}`, { method: "DELETE" }),
  addComment: (taskId: string, content: string) => request<any>(`/tasks/${taskId}/comments`, { method: "POST", body: JSON.stringify({ content }) }),
  toggleSubtask: (taskId: string, subtaskId: string, completed: boolean) => request<any>(`/tasks/${taskId}/subtasks`, { method: "PATCH", body: JSON.stringify({ subtaskId, completed }) }),

  // Projects
  getProjects: () => request<any[]>("/projects"),
  getProjectById: (id: string) => request<any>(`/projects/${id}`),
  createProject: (data: any) => request<any>("/projects", { method: "POST", body: JSON.stringify(data) }),
  updateProject: (id: string, data: any) => request<any>(`/projects/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  deleteProject: (id: string) => request<any>(`/projects/${id}`, { method: "DELETE" }),
};
