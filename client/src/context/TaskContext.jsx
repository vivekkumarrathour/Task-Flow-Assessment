import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { api } from "../services/api";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalTasks: 0,
    hasNext: false,
    hasPrev: false,
  });
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    category: "",
    sortBy: "createdAt",
    sortOrder: "desc",
    page: 1,
    limit: 10,
  });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getTasks(filters);
      if (response.success) {
        setTasks(response.tasks);
        setPagination(response.pagination);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const response = await api.getDashboardStats();
      if (response.success) {
        setStats(response.stats);
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await api.getCategories();
      if (response.success) {
        setCategories(response.categories);
      }
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
    fetchStats();
    fetchCategories();
  }, [fetchTasks, fetchStats, fetchCategories]);

  const createTask = async (taskData) => {
    setError(null);
    try {
      const response = await api.createTask(taskData);
      if (response.success) {
        await fetchTasks();
        await fetchStats();
        await fetchCategories();
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const updateTask = async (id, taskData) => {
    setError(null);
    try {
      const response = await api.updateTask(id, taskData);
      if (response.success) {
        await fetchTasks();
        await fetchStats();
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const deleteTask = async (id) => {
    setError(null);
    try {
      const response = await api.deleteTask(id);
      if (response.success) {
        await fetchTasks();
        await fetchStats();
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const setPage = (page) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const value = {
    tasks,
    stats,
    categories,
    loading,
    error,
    pagination,
    filters,
    createTask,
    updateTask,
    deleteTask,
    updateFilters,
    setPage,
    refetch: fetchTasks,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}