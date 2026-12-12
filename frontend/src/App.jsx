
import { useEffect, useState } from "react";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "./services/taskService";

import "./App.css";

const initialForm = {
    title: "",
    description: "",
    priority: "Medium",
    status: "To Do",
    dueDate: ""
};

// Calculate deadline information
function getDueInfo(dueDate) {
    if (!dueDate) return null;

    const date = new Date(dueDate);

    if (Number.isNaN(date.getTime())) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    const difference = Math.round(
        (due - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
        return {
            label: `Overdue by ${Math.abs(difference)} day(s)`,
            type: "overdue"
        };
    }

    if (difference === 0) {
        return {
            label: "Due today",
            type: "today"
        };
    }

    if (difference <= 7) {
        return {
            label: `Due in ${difference} day(s)`,
            type: "soon"
        };
    }

    return {
        label: `Due ${due.toLocaleDateString()}`,
        type: "normal"
    };
}

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [formError, setFormError] = useState("");
    const [notice, setNotice] = useState("");

    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [activeView, setActiveView] = useState("dashboard");
    const [showProfile, setShowProfile] = useState(false);

    const [formData, setFormData] = useState(initialForm);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    // Load tasks from MongoDB
    const fetchTasks = async () => {
        try {
            setError("");

            const result = await getTasks();
            setTasks(result.data || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load tasks."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Calculate dashboard analytics
    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const pending = tasks.filter(
        task => task.status === "To Do"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const completionRate = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    const overdueCount = tasks.filter(
        task =>
            task.status !== "Completed" &&
            getDueInfo(task.dueDate)?.type === "overdue"
    ).length;

    const dueSoonCount = tasks.filter(
        task => {
            const due = getDueInfo(task.dueDate);

            return (
                task.status !== "Completed" &&
                due &&
                (due.type === "today" || due.type === "soon")
            );
        }
    ).length;

    const highPriorityCount = tasks.filter(
        task =>
            task.priority === "High" &&
            task.status !== "Completed"
    ).length;

    const priorityCounts = ["High", "Medium", "Low"].map(
        priority => ({
            name: priority,
            count: tasks.filter(
                task => task.priority === priority
            ).length
        })
    );

    // Form input handler
    const handleChange = event => {
        const { name, value } = event.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    // Open new task form
    const openCreateForm = () => {
        setEditingId(null);
        setFormData(initialForm);
        setFormError("");
        setShowForm(true);
    };

    // Reset form
    const resetForm = () => {
        setFormData(initialForm);
        setEditingId(null);
        setFormError("");
        setShowForm(false);
    };

    // Create and update tasks
    const handleSubmit = async event => {
        event.preventDefault();

        try {
            setSaving(true);
            setFormError("");
            setNotice("");

            const taskData = {
                ...formData,
                title: formData.title.trim(),
                description: formData.description.trim(),
                dueDate: formData.dueDate || null
            };

            if (editingId) {
                const result = await updateTask(
                    editingId,
                    taskData
                );

                setTasks(previous =>
                    previous.map(task =>
                        task._id === editingId
                            ? result.data
                            : task
                    )
                );

                setNotice("Task updated successfully.");

            } else {
                const result = await createTask(taskData);

                setTasks(previous => [
                    result.data,
                    ...previous
                ]);

                setNotice("New task created successfully.");
            }

            resetForm();

        } catch (err) {
            setFormError(
                err.response?.data?.message ||
                "Unable to save task."
            );
        } finally {
            setSaving(false);
        }
    };

    // Edit existing task
    const handleEdit = task => {
        setEditingId(task._id);

        setFormData({
            title: task.title || "",
            description: task.description || "",
            priority: task.priority || "Medium",
            status: task.status || "To Do",
            dueDate: task.dueDate
                ? String(task.dueDate).slice(0, 10)
                : ""
        });

        setFormError("");
        setNotice("");
        setShowForm(true);
    };

    // Delete task
    const handleDelete = async id => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setNotice("");

            await deleteTask(id);

            setTasks(previous =>
                previous.filter(task => task._id !== id)
            );

            if (editingId === id) {
                resetForm();
            }

            setNotice("Task deleted successfully.");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete task."
            );
        }
    };

    // Change task status directly from card
    const handleQuickStatus = async (task, newStatus) => {
        const oldStatus = task.status;

        setTasks(previous =>
            previous.map(item =>
                item._id === task._id
                    ? { ...item, status: newStatus }
                    : item
            )
        );

        try {
            const result = await updateTask(
                task._id,
                { status: newStatus }
            );

            setTasks(previous =>
                previous.map(item =>
                    item._id === task._id
                        ? result.data
                        : item
                )
            );

        } catch (err) {
            // Restore old status if backend update fails
            setTasks(previous =>
                previous.map(item =>
                    item._id === task._id
                        ? { ...item, status: oldStatus }
                        : item
                )
            );

            setError(
                err.response?.data?.message ||
                "Unable to update task status."
            );
        }
    };

    // Search and filter
    const filteredTasks = tasks
        .filter(task => {
            const query = search.toLowerCase();

            const searchMatch =
                String(task.title || "")
                    .toLowerCase()
                    .includes(query) ||
                String(task.description || "")
                    .toLowerCase()
                    .includes(query);

            const statusMatch =
                statusFilter === "All" ||
                task.status === statusFilter;

            const priorityMatch =
                priorityFilter === "All" ||
                task.priority === priorityFilter;

            return searchMatch && statusMatch && priorityMatch;
        })
        .sort((a, b) => {
            if (sortBy === "oldest") {
                return new Date(a.createdAt || 0) -
                    new Date(b.createdAt || 0);
            }

            if (sortBy === "dueDate") {
                const first = a.dueDate
                    ? new Date(a.dueDate).getTime()
                    : Infinity;

                const second = b.dueDate
                    ? new Date(b.dueDate).getTime()
                    : Infinity;

                return first - second;
            }

            if (sortBy === "priority") {
                const rank = { High: 1, Medium: 2, Low: 3 };

                return (
                    (rank[a.priority] || 4) -
                    (rank[b.priority] || 4)
                );
            }

            return new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0);
        });

    return (
        <div className="app">

            {/* SIDEBAR */}
            <aside className="sidebar">

                <h2 className="logo">
                    TaskFlow<span>.</span>
                </h2>

                <p className="nav-heading">WORKSPACE</p>

                <button
                    className={`nav-item ${
                        activeView === "dashboard" ? "active" : ""
                    }`}
                    onClick={() => {
                        setActiveView("dashboard");
                        setShowProfile(false);
                    }}
                >
                    ◫ Dashboard
                </button>

                <button
                    className={`nav-item ${
                        activeView === "tasks" ? "active" : ""
                    }`}
                    onClick={() => {
                        setActiveView("tasks");
                        setShowProfile(false);
                    }}
                >
                    ✓ My Tasks
                </button>

                <div className="sidebar-bottom">

                    <button
                        className="profile profile-button"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        <div className="avatar">S</div>

                        <div className="profile-info">
                            <strong>TaskFlow User</strong>
                            <small>Workspace Member</small>
                        </div>

                        <span className="profile-arrow">
                            {showProfile ? "▲" : "▼"}
                        </span>
                    </button>

                    {showProfile && (
                        <div className="profile-menu">
                            <h3>TaskFlow User</h3>
                            <p>Workspace Member</p>
                            <small>TaskFlow Demo Account</small>

                            <button
                                onClick={() => setShowProfile(false)}
                            >
                                Close Profile
                            </button>
                        </div>
                    )}

                </div>
            </aside>

            {/* MAIN AREA */}
            <main className="main">

                <header className="topbar">
                    <span>
                        Workspace / {
                            activeView === "dashboard"
                                ? "Dashboard"
                                : "My Tasks"
                        }
                    </span>

                    <span className="online">
                        ● Connected to API
                    </span>
                </header>

                <div className="content taskflow-content">

                    {/* DASHBOARD OVERVIEW */}
                    {activeView === "dashboard" && (
                        <>

                            <section className="hero-row">

                                <div>
                                    <p className="eyebrow">
                                        WORKSPACE OVERVIEW
                                    </p>

                                    <h1>Good work starts with clarity.</h1>

                                    <p>
                                        Stay focused, manage priorities
                                        and track your progress.
                                    </p>
                                </div>

                                <button
                                    className="primary-btn"
                                    onClick={openCreateForm}
                                >
                                    + Create Task
                                </button>

                            </section>

                            {/* KPI CARDS */}
                            <section className="metric-grid">

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Total Tasks</span>
                                        <span className="metric-icon purple">
                                            ◫
                                        </span>
                                    </div>

                                    <strong>{tasks.length}</strong>

                                    <small>All workspace tasks</small>
                                </div>

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Completed</span>
                                        <span className="metric-icon green">
                                            ✓
                                        </span>
                                    </div>

                                    <strong>{completed}</strong>

                                    <small>{completionRate}% completion rate</small>
                                </div>

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>In Progress</span>
                                        <span className="metric-icon blue">
                                            ◷
                                        </span>
                                    </div>

                                    <strong>{inProgress}</strong>

                                    <small>Currently being worked on</small>
                                </div>

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Overdue</span>
                                        <span className="metric-icon red">
                                            !
                                        </span>
                                    </div>

                                    <strong>{overdueCount}</strong>

                                    <small>Uncompleted overdue tasks</small>
                                </div>

                            </section>

                            {/* ANALYTICS */}
                            <section className="insights-grid">

                                <div className="analytics-panel">

                                    <div className="panel-heading">
                                        <div>
                                            <h2>Productivity overview</h2>
                                            <p>Your task completion progress</p>
                                        </div>

                                        <strong className="completion-rate">
                                            {completionRate}%
                                        </strong>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${completionRate}%`
                                            }}
                                        />
                                    </div>

                                    <div className="progress-labels">
                                        <span>
                                            {completed} completed
                                        </span>
                                        <span>
                                            {tasks.length - completed} remaining
                                        </span>
                                    </div>

                                    <div className="progress-summary">
                                        <div>
                                            <strong>{pending}</strong>
                                            <span>To Do</span>
                                        </div>

                                        <div>
                                            <strong>{inProgress}</strong>
                                            <span>In Progress</span>
                                        </div>

                                        <div>
                                            <strong>{completed}</strong>
                                            <span>Completed</span>
                                        </div>
                                    </div>

                                </div>

                                <div className="analytics-panel">

                                    <div className="panel-heading">
                                        <div>
                                            <h2>Priority breakdown</h2>
                                            <p>Task distribution by priority</p>
                                        </div>
                                    </div>

                                    {priorityCounts.map(item => {
                                        const percentage = tasks.length
                                            ? (item.count / tasks.length) * 100
                                            : 0;

                                        return (
                                            <div
                                                className="priority-row"
                                                key={item.name}
                                            >
                                                <div className="priority-row-label">
                                                    <span>{item.name}</span>
                                                    <strong>{item.count}</strong>
                                                </div>

                                                <div className="priority-track">
                                                    <div
                                                        className={`priority-fill ${item.name.toLowerCase()}`}
                                                        style={{
                                                            width: `${percentage}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}

                                </div>

                            </section>

                            {/* SMART TASK INSIGHTS */}
                            <section className="focus-grid">

                                <div className="focus-card focus-red">
                                    <span>Overdue tasks</span>
                                    <strong>{overdueCount}</strong>
                                    <small>Tasks past their deadline</small>
                                </div>

                                <div className="focus-card focus-blue">
                                    <span>Due soon</span>
                                    <strong>{dueSoonCount}</strong>
                                    <small>Due today or within 7 days</small>
                                </div>

                                <div className="focus-card focus-purple">
                                    <span>High priority open</span>
                                    <strong>{highPriorityCount}</strong>
                                    <small>High priority tasks not completed</small>
                                </div>

                            </section>

                        </>
                    )}

                    {/* MY TASKS PAGE */}
                    {activeView === "tasks" && (
                        <section className="page-heading">
                            <p className="eyebrow">WORKSPACE</p>
                            <h1>My Tasks</h1>
                            <p>
                                Organise your workload and stay on top
                                of your deadlines.
                            </p>
                        </section>
                    )}

                    {/* TASK MANAGEMENT */}
                    <section className="task-section">

                        <div className="section-heading">
                            <div>
                                <h2>
                                    {activeView === "dashboard"
                                        ? "Recent tasks"
                                        : "All my tasks"}
                                </h2>

                                <p>
                                    Manage your tasks from one place.
                                </p>
                            </div>

                            <button
                                className="add-task-btn"
                                onClick={
                                    showForm ? resetForm : openCreateForm
                                }
                            >
                                {showForm ? "Cancel" : "+ Add Task"}
                            </button>
                        </div>

                        {/* CREATE / EDIT FORM */}
                        {showForm && (
                            <form
                                className="task-form"
                                onSubmit={handleSubmit}
                            >

                                <h3>
                                    {editingId
                                        ? "Edit Task"
                                        : "Create New Task"}
                                </h3>

                                <div className="form-field">
                                    <label>Task Title</label>

                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Enter task title"
                                        minLength={3}
                                        maxLength={100}
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Description</label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Describe your task"
                                        maxLength={500}
                                    />
                                </div>

                                <div className="form-grid">

                                    <div className="form-field">
                                        <label>Priority</label>

                                        <select
                                            name="priority"
                                            value={formData.priority}
                                            onChange={handleChange}
                                        >
                                            <option value="Low">Low</option>
                                            <option value="Medium">Medium</option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>

                                    <div className="form-field">
                                        <label>Status</label>

                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                        >
                                            <option value="To Do">To Do</option>
                                            <option value="In Progress">
                                                In Progress
                                            </option>
                                            <option value="Completed">
                                                Completed
                                            </option>
                                        </select>
                                    </div>

                                </div>

                                <div className="form-field">
                                    <label>Due Date</label>

                                    <input
                                        type="date"
                                        name="dueDate"
                                        value={formData.dueDate}
                                        onChange={handleChange}
                                    />
                                </div>

                                {formError && (
                                    <p className="form-error">
                                        {formError}
                                    </p>
                                )}

                                <div className="form-actions">

                                    <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={resetForm}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="add-task-btn"
                                        disabled={saving}
                                    >
                                        {saving
                                            ? "Saving..."
                                            : editingId
                                                ? "Update Task"
                                                : "Create Task"}
                                    </button>

                                </div>

                            </form>
                        )}

                        {notice && (
                            <div className="success-message">
                                ✓ {notice}
                                <button onClick={() => setNotice("")}>
                                    ×
                                </button>
                            </div>
                        )}

                        {/* SEARCH, FILTER AND SORT */}
                        <div className="task-filters">

                            <input
                                type="search"
                                value={search}
                                onChange={event =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search by title or description..."
                            />

                            <select
                                value={statusFilter}
                                onChange={event =>
                                    setStatusFilter(event.target.value)
                                }
                            >
                                <option value="All">All Statuses</option>
                                <option value="To Do">To Do</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>

                            <select
                                value={priorityFilter}
                                onChange={event =>
                                    setPriorityFilter(event.target.value)
                                }
                            >
                                <option value="All">All Priorities</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>

                            <select
                                value={sortBy}
                                onChange={event =>
                                    setSortBy(event.target.value)
                                }
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                                <option value="dueDate">Due Date</option>
                                <option value="priority">Priority</option>
                            </select>

                        </div>

                        <div className="filter-result">
                            Showing {filteredTasks.length} of {tasks.length} tasks
                        </div>

                        {error && (
                            <p className="error">{error}</p>
                        )}

                        {loading && <p>Loading tasks...</p>}

                        {!loading && !error && filteredTasks.length === 0 && (
                            <div className="empty-state">
                                <h3>No tasks found</h3>
                                <p>
                                    Try another search or create a new task.
                                </p>
                            </div>
                        )}

                        {/* TASK CARDS */}
                        {!loading && !error && filteredTasks.map(task => {
                            const dueInfo = getDueInfo(task.dueDate);

                            return (
                                <article
                                    className="task-card"
                                    key={task._id}
                                >

                                    <div className="task-information">

                                        <h3>{task.title}</h3>

                                        <p>
                                            {task.description ||
                                                "No description provided."}
                                        </p>

                                        {dueInfo && (
                                            <span
                                                className={`due-badge ${dueInfo.type}`}
                                            >
                                                ◷ {dueInfo.label}
                                            </span>
                                        )}

                                    </div>

                                    <div className="task-meta">

                                        <span
                                            className={`priority ${task.priority.toLowerCase()}`}
                                        >
                                            {task.priority}
                                        </span>

                                        <select
                                            className="quick-status"
                                            value={task.status}
                                            onChange={event =>
                                                handleQuickStatus(
                                                    task,
                                                    event.target.value
                                                )
                                            }
                                            aria-label={`Update status for ${task.title}`}
                                        >
                                            <option value="To Do">To Do</option>
                                            <option value="In Progress">
                                                In Progress
                                            </option>
                                            <option value="Completed">
                                                Completed
                                            </option>
                                        </select>

                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEdit(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                handleDelete(task._id)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </article>
                            );
                        })}

                    </section>

                    <footer className="app-footer">
                        TaskFlow · MERN Stack Project · Built with React,
                        Express, Node.js and MongoDB
                    </footer>

                </div>

            </main>

        </div>
    );
}

export default App;
