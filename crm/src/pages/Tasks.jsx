
import React, { useState } from "react";
import "../styles/Tasks.css";

function Tasks() {
  const initialForm = {
    title: "",
    description: "",
    assignedTo: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
  };

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Customer Follow-up",
      description: "Contact new customers",
      assignedTo: "Arun",
      priority: "High",
      status: "In Progress",
      dueDate: "2026-12-01"
    },
    {
      id: 2,
      title: "Prepare Sales Report",
      description: "Monthly sales report",
      assignedTo: "Priya",
      priority: "Medium",
      status: "Pending",
      dueDate: "2026-12-15"
    }
  ]);

  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;
  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editId ? { ...task, ...form } : task
        )
      );
      setEditId(null);
    } else {
      setTasks((prev) => [
        ...prev,
        { id: Date.now(), ...form }
      ]);
    }

    setForm(initialForm);
    setCurrentPage(1);
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setForm({
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm(initialForm);
  };

  const isOverdue = (task) =>
    task.status !== "Completed" && task.dueDate < today;

  const filteredTasks = tasks.filter((task) => {
    const searchValue = search.toLowerCase();

    const matchesSearch = [
      task.title,
      task.description,
      task.assignedTo
    ].some((value) =>
      value.toLowerCase().includes(searchValue)
    );

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (safePage - 1) * itemsPerPage;

  const currentTasks = filteredTasks.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;
  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const overdueTasks = tasks.filter(isOverdue).length;

  const getStatusClass = (status) => {
    if (status === "Completed") return "task-status-completed";
    if (status === "In Progress") return "task-status-progress";
    return "task-status-pending";
  };

  const getPriorityClass = (priority) => {
    if (priority === "High") return "task-priority-high";
    if (priority === "Medium") return "task-priority-medium";
    return "task-priority-low";
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
    setCurrentPage(1);
  };

  return (
    <div className="tasks-page">

      {/* Page Header */}
      <div className="tasks-header">
        <div>
          <span className="tasks-subtitle">CRM / TASKS</span>
          <h2>Task Management</h2>
          <p>Assign, organize and track your team's daily activities.</p>
        </div>

        <div className="tasks-header-icon">
          <i className="bi bi-list-check"></i>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="tasks-stats">

        <div className="task-stat-card">
          <div>
            <p>Total Tasks</p>
            <h3>{totalTasks}</h3>
            <span>All assigned tasks</span>
          </div>
          <div className="task-stat-icon task-total-icon">
            <i className="bi bi-clipboard-check"></i>
          </div>
        </div>

        <div className="task-stat-card">
          <div>
            <p>Pending</p>
            <h3>{pendingTasks}</h3>
            <span>Waiting to start</span>
          </div>
          <div className="task-stat-icon task-pending-icon">
            <i className="bi bi-clock-history"></i>
          </div>
        </div>

        <div className="task-stat-card">
          <div>
            <p>In Progress</p>
            <h3>{progressTasks}</h3>
            <span>Currently working</span>
          </div>
          <div className="task-stat-icon task-progress-icon">
            <i className="bi bi-arrow-repeat"></i>
          </div>
        </div>

        <div className="task-stat-card">
          <div>
            <p>Completed</p>
            <h3>{completedTasks}</h3>
            <span>Successfully completed</span>
          </div>
          <div className="task-stat-icon task-completed-icon">
            <i className="bi bi-check-circle-fill"></i>
          </div>
        </div>

        <div className="task-stat-card">
          <div>
            <p>Overdue</p>
            <h3>{overdueTasks}</h3>
            <span>Past due date</span>
          </div>
          <div className="task-stat-icon task-overdue-icon">
            <i className="bi bi-exclamation-circle"></i>
          </div>
        </div>

      </div>

      {/* Task Form */}
      <div className="task-card">

        <div className="task-card-heading">
          <div>
            <h4>
              <i className="bi bi-plus-square"></i>
              {editId !== null ? " Edit Task" : " Create New Task"}
            </h4>
            <p>Enter task details and assign it to an employee.</p>
          </div>

          <span className="task-form-tag">
            {editId !== null ? "EDIT MODE" : "NEW TASK"}
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="task-form-grid">

            <div className="task-field">
              <label>Task Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter task title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="task-field">
              <label>Assigned To</label>
              <select
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
                required
              >
                <option value="">Select Employee</option>
                <option value="Arun">Arun</option>
                <option value="Priya">Priya</option>
                <option value="Rahul">Rahul</option>
                <option value="Divya">Divya</option>
              </select>
            </div>

            <div className="task-field task-description-field">
              <label>Description</label>
              <textarea
                name="description"
                rows="3"
                placeholder="Enter task description"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            <div className="task-field">
              <label>Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="task-field">
              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="task-field">
              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="task-form-actions">
            <button type="submit" className="task-primary-btn">
              <i className={`bi ${editId !== null ? "bi-check-circle" : "bi-plus-circle"}`}></i>
              {editId !== null ? " Update Task" : " Add Task"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="task-cancel-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

      </div>

      {/* Task List */}
      <div className="task-card task-list-card">

        <div className="task-list-heading">
          <div>
            <h4>Task Directory</h4>
            <p>View and manage all assigned tasks.</p>
          </div>

          <span className="task-count">
            {filteredTasks.length} Tasks
          </span>
        </div>

        {/* Search and Filters */}
        <div className="task-toolbar">

          <div className="task-search">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search task or employee..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            className="task-filter"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            className="task-filter"
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <button className="task-reset-btn" onClick={resetFilters}>
            <i className="bi bi-arrow-counterclockwise"></i> Reset
          </button>

        </div>

        {/* Task Table */}
        <div className="table-responsive">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>TASK DETAILS</th>
                <th>ASSIGNED TO</th>
                <th>PRIORITY</th>
                <th>STATUS</th>
                <th>DUE DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {currentTasks.map((task) => (
                <tr key={task.id}>

                  <td>
                    <div className="task-title-cell">
                      <strong>{task.title}</strong>
                      <small>{task.description || "No description"}</small>
                    </div>
                  </td>

                  <td>
                    <span className="task-assignee">
                      <i className="bi bi-person-circle"></i>
                      {task.assignedTo}
                    </span>
                  </td>

                  <td>
                    <span className={`task-badge ${getPriorityClass(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>

                  <td>
                    <span className={`task-badge ${getStatusClass(task.status)}`}>
                      {task.status}
                    </span>
                  </td>

                  <td>
                    <div className={isOverdue(task) ? "task-date overdue-date" : "task-date"}>
                      <span>{task.dueDate}</span>
                      {isOverdue(task) && <small>Overdue</small>}
                    </div>
                  </td>

                  <td>
                    <div className="task-actions">
                      <button
                        className="task-edit-btn"
                        onClick={() => handleEdit(task)}
                        title="Edit Task"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="task-delete-btn"
                        onClick={() => handleDelete(task.id)}
                        title="Delete Task"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {currentTasks.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="task-empty">
                      <i className="bi bi-clipboard-x"></i>
                      <h5>No Tasks Found</h5>
                      <p>Try changing your search or filters.</p>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="task-pagination">

          <p>
            Showing {filteredTasks.length === 0 ? 0 : startIndex + 1}
            {" - "}
            {Math.min(startIndex + itemsPerPage, filteredTasks.length)}
            {" of "}
            {filteredTasks.length} tasks
          </p>

          <div className="task-page-buttons">
            <button
              disabled={safePage === 1}
              onClick={() => setCurrentPage(safePage - 1)}
            >
              <i className="bi bi-chevron-left"></i> Previous
            </button>

            <span>Page {safePage} of {Math.max(totalPages, 1)}</span>

            <button
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage(safePage + 1)}
            >
              Next <i className="bi bi-chevron-right"></i>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Tasks;
