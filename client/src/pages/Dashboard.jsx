import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { formatDate } from "../utils/date";

export function Dashboard() {
  const { stats, recentTasks, upcomingDeadlines, loading, refetch } = useTasks();

  useEffect(() => {
    refetch();
  }, [refetch]);

  if (loading && !stats) {
    return (
      <div className="dashboard-loading">
        <div className="spinner-large" aria-label="Loading dashboard" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Tasks",
      value: stats?.totalTasks || 0,
      icon: "tasks",
      color: "blue",
    },
    {
      title: "Completed",
      value: stats?.completedTasks || 0,
      icon: "completed",
      color: "green",
    },
    {
      title: "Pending",
      value: stats?.pendingTasks || 0,
      icon: "pending",
      color: "orange",
    },
    {
      title: "Overdue",
      value: stats?.overdueTasks || 0,
      icon: "overdue",
      color: "red",
    },
  ];

  const getIcon = (type) => {
    switch (type) {
      case "tasks":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        );
      case "completed":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        );
      case "pending":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
      case "overdue":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "priority-high";
      case "Medium":
        return "priority-medium";
      case "Low":
        return "priority-low";
      default:
        return "";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "status-completed";
      case "In Progress":
        return "status-in-progress";
      case "Pending":
        return "status-pending";
      default:
        return "";
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Overview of your tasks and progress</p>
      </div>

      <div className="stats-grid" role="list" aria-label="Task statistics">
        {statCards.map((stat) => (
          <article key={stat.title} className="stat-card" role="listitem">
            <div className="stat-icon" style={{ backgroundColor: `var(--color-${stat.color}-light)` }}>
              {getIcon(stat.icon)}
            </div>
            <div className="stat-content">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.title}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="progress-section">
        <div className="progress-card">
          <div className="progress-header">
            <h2>Completion Progress</h2>
            <span className="progress-percentage">{stats?.completionPercentage || 0}%</span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuenow={stats?.completionPercentage || 0} aria-valuemin={0} aria-valuemax={100}>
            <div
              className="progress-fill"
              style={{ width: `${stats?.completionPercentage || 0}%` }}
            />
          </div>
          <p className="progress-text">
            {stats?.completedTasks || 0} of {stats?.totalTasks || 0} tasks completed
          </p>
        </div>
      </div>

      <div className="dashboard-sections">
        <section className="dashboard-section" aria-labelledby="recent-tasks-heading">
          <div className="section-header">
            <h2 id="recent-tasks-heading">Recent Tasks</h2>
            <Link to="/tasks" className="btn btn-text">View all</Link>
          </div>
          {recentTasks && recentTasks.length > 0 ? (
            <div className="task-list">
              {recentTasks.slice(0, 5).map((task) => (
                <article key={task._id} className="task-item">
                  <div className="task-item-main">
                    <h3 className="task-item-title">{task.title}</h3>
                    <div className="task-item-meta">
                      <span className={`priority-badge ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className={`status-badge ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                  {task.dueDate && (
                    <time className="task-item-date" dateTime={task.dueDate}>
                      {formatDate(task.dueDate)}
                    </time>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              <p>No tasks yet</p>
              <Link to="/tasks" className="btn btn-primary">
                Create your first task
              </Link>
            </div>
          )}
        </section>

        <section className="dashboard-section" aria-labelledby="upcoming-heading">
          <div className="section-header">
            <h2 id="upcoming-heading">Upcoming Deadlines</h2>
          </div>
          {upcomingDeadlines && upcomingDeadlines.length > 0 ? (
            <div className="task-list">
              {upcomingDeadlines.slice(0, 5).map((task) => (
                <article key={task._id} className="task-item">
                  <div className="task-item-main">
                    <h3 className="task-item-title">{task.title}</h3>
                    <div className="task-item-meta">
                      <span className={`priority-badge ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  <time className="task-item-date" dateTime={task.dueDate}>
                    {formatDate(task.dueDate)}
                  </time>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <p>No upcoming deadlines</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}