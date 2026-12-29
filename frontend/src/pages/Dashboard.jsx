import { useCallback, useEffect, useState } from "react";
import { FiCheckSquare, FiClock, FiList, FiActivity } from "react-icons/fi";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import api from "../services/api";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Task form state
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Task list filters and pagination
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);

  // Dashboard data
  const [stats, setStats] = useState({
    totalTasks: 0,
    Pending: 0,
    "In Progress": 0,
    Completed: 0,
  });

  const [tasks, setTasks] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks using the current search, filters and pagination
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = {
        page,
        limit: 10,
        sort: sortOrder,
      };

      if (search.trim()) params.search = search.trim();
      if (statusFilter !== "All") params.status = statusFilter;
      if (priorityFilter !== "All") params.priority = priorityFilter;

      const response = await api.get("/tasks", { params });

      setTasks(response.data.tasks);
      setTotalPages(response.data.pagination.totalPages);
      setTotalItems(response.data.pagination.totalTasks);
    } catch (err) {
      setError(err.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, priorityFilter, sortOrder]);

  // Fetch task statistics
  const fetchStats = useCallback(async () => {
    setStatsLoading(true);

    try {
      const response = await api.get("/tasks/stats");

      setStats({
        ...response.data.stats,
        totalTasks: response.data.totalTasks,
      });
    } catch (err) {
      setError(err.message || "Unable to load task statistics.");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Load tasks whenever filters or page change
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Load statistics once when the dashboard mounts
  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Refresh tasks and statistics after a mutation
  const refreshDashboard = async () => {
    await Promise.all([fetchTasks(), fetchStats()]);
  };

  const openCreateForm = () => {
    setEditingTask(null);
    setIsTaskFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const closeTaskForm = () => {
    setIsTaskFormOpen(false);
    setEditingTask(null);
  };

  // Create or update a task
  const handleTaskSubmit = async (formData) => {
    setError("");

    try {
      if (editingTask) {
        await api.patch(`/tasks/${editingTask._id}`, formData);
      } else {
        await api.post("/tasks", formData);
      }

      closeTaskForm();

      // Return to first page so the changed task is easier to find
      setPage(1);

      await refreshDashboard();
    } catch (err) {
      setError(err.message || "Unable to save task.");
    }
  };

  // Delete a task
  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`,
    );

    if (!confirmed) return;

    setError("");

    try {
      await api.delete(`/tasks/${task._id}`);

      // If the last item on a page was deleted, move back one page
      if (tasks.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        await refreshDashboard();
      }
    } catch (err) {
      setError(err.message || "Unable to delete task.");
    }
  };

  // Reset pagination when filters change
  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handlePriorityChange = (value) => {
    setPriorityFilter(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSortOrder(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="min-h-screen lg:pl-64">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onAddTask={openCreateForm}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          {/* Dashboard heading */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Overview</h2>

            <p className="mt-1 text-sm text-slate-500">
              Here's what's happening with your tasks.
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Tasks"
              value={statsLoading ? "—" : stats.totalTasks}
              description="All your tasks"
              icon={<FiList size={20} />}
              color="indigo"
            />

            <StatCard
              title="Pending"
              value={statsLoading ? "—" : stats.Pending}
              description="Waiting to be started"
              icon={<FiClock size={20} />}
              color="amber"
            />

            <StatCard
              title="In Progress"
              value={statsLoading ? "—" : stats["In Progress"]}
              description="Currently being worked on"
              icon={<FiActivity size={20} />}
              color="blue"
            />

            <StatCard
              title="Completed"
              value={statsLoading ? "—" : stats.Completed}
              description="Successfully finished"
              icon={<FiCheckSquare size={20} />}
              color="emerald"
            />
          </section>

          {/* Task management */}
          <section className="mt-8">
            <TaskList
              tasks={tasks}
              search={search}
              onSearchChange={handleSearchChange}
              statusFilter={statusFilter}
              onStatusChange={handleStatusChange}
              priorityFilter={priorityFilter}
              onPriorityChange={handlePriorityChange}
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
              onEdit={openEditForm}
              onDelete={handleDeleteTask}
              page={page}
              totalPages={totalPages}
              totalItems={totalItems}
              onPageChange={setPage}
              loading={loading}
            />
          </section>
        </main>
      </div>

      {/* Create / Edit Task Modal */}
      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={closeTaskForm}
        onSubmit={handleTaskSubmit}
        initialData={editingTask}
      />
    </div>
  );
};

export default Dashboard;
