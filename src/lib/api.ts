import axios from "axios";
import { User, Equipment, Lab, Verification, Department } from "@/types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: async (data: {
    name: string;
    email: string;
    password: string;
    role: string;
    phone?: string;
    departmentId?: string;
  }) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
  },

  logout: async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getMe: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};

// Equipment API
export const equipmentApi = {
  getAll: async (filters?: {
    search?: string;
    status?: string;
    labId?: string;
    departmentId?: string;
  }) => {
    const response = await api.get("/equipment", { params: filters });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/equipment/${id}`);
    return response.data;
  },

  getByQRCode: async (qrCode: string) => {
    const response = await api.get(`/equipment/qr/${qrCode}`);
    return response.data;
  },

  create: async (data: Partial<Equipment>) => {
    const response = await api.post("/equipment", data);
    return response.data;
  },

  update: async (id: string, data: Partial<Equipment>) => {
    const response = await api.put(`/equipment/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/equipment/${id}`);
  },
};

// Lab API
export const labApi = {
  getAll: async (filters?: { departmentId?: string }) => {
    const response = await api.get("/labs", { params: filters });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/labs/${id}`);
    return response.data;
  },

  create: async (data: Partial<Lab>) => {
    const response = await api.post("/labs", data);
    return response.data;
  },

  update: async (id: string, data: Partial<Lab>) => {
    const response = await api.put(`/labs/${id}`, data);
    return response.data;
  },
};

// Verification API
export const verificationApi = {
  getAll: async (filters?: {
    startDate?: Date;
    endDate?: Date;
    status?: string;
    equipmentId?: string;
    labId?: string;
  }) => {
    const response = await api.get("/verifications", { params: filters });
    return response.data;
  },

  create: async (data: Partial<Verification>) => {
    const response = await api.post("/verifications", data);
    return response.data;
  },

  getMonthlyStatus: async (month: number, year: number) => {
    const response = await api.get("/verifications/monthly-status", {
      params: { month, year },
    });
    return response.data;
  },
};

// Dashboard API
export const dashboardApi = {
  getOverview: async () => {
    const response = await api.get("/dashboard/overview");
    return response.data;
  },
};

// Department API
export const departmentApi = {
  getAll: async () => {
    const response = await api.get("/departments");
    return response.data;
  },
};

// User API
export const userApi = {
  getAll: async () => {
    const response = await api.get("/users");
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  create: async (data: Partial<User>) => {
    const response = await api.post("/users", data);
    return response.data;
  },

  update: async (id: string, data: Partial<User>) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/users/${id}`);
  },
};

export default api;
