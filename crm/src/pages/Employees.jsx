
import React, { useState } from "react";
import "../styles/Employees.css";

function Employees() {
  const initialEmployees = [
    {
      id: 1,
      name: "Arun Kumar",
      email: "arun@gmail.com",
      phone: "9876543210",
      department: "IT",
      designation: "Developer",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      phone: "9876543211",
      department: "HR",
      designation: "HR Executive",
      status: "Active"
    },
    {
      id: 3,
      name: "Sumitha",
      email: "sumitha@gmail.com",
      phone: "9807654321",
      department: "DM",
      designation: "DM Executive",
      status: "Inactive"
    },
    {
      id: 4,
      name: "Shree",
      email: "shree@gmail.com",
      phone: "9867543210",
      department: "Finance",
      designation: "Accountant",
      status: "Active"
    }
  ];

  const initialForm = {
    name: "",
    email: "",
    phone: "",
    department: "IT",
    designation: "",
    status: "Active"
  };

  const [employees, setEmployees] = useState(initialEmployees);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editId
            ? { ...employee, ...form }
            : employee
        )
      );
      setEditId(null);
    } else {
      setEmployees((prev) => [
        ...prev,
        { id: Date.now(), ...form }
      ]);
    }

    setForm(initialForm);
    setCurrentPage(1);
  };

  const handleEdit = (employee) => {
    setEditId(employee.id);
    setForm({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      status: employee.status
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase();

    const matchesSearch = [
      employee.name,
      employee.email,
      employee.phone,
      employee.department,
      employee.designation
    ].some((value) =>
      value.toLowerCase().includes(searchValue)
    );

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (safePage - 1) * itemsPerPage;

  const currentEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setCurrentPage(1);
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm(initialForm);
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="employees-page">

      {/* Page Header */}
      <div className="employees-header">
        <div>
          <span className="employees-subtitle">CRM / EMPLOYEES</span>
          <h2>Employee Management</h2>
          <p>Manage your team, departments and employee details.</p>
        </div>

        <div className="employees-header-icon">
          <i className="bi bi-people-fill"></i>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="employee-stats">

        <div className="employee-stat-card total-stat">
          <div className="employee-stat-icon">
            <i className="bi bi-people"></i>
          </div>
          <div>
            <p>Total Employees</p>
            <h3>{totalEmployees}</h3>
            <span>Registered employees</span>
          </div>
        </div>

        <div className="employee-stat-card active-stat">
          <div className="employee-stat-icon">
            <i className="bi bi-person-check"></i>
          </div>
          <div>
            <p>Active Employees</p>
            <h3>{activeEmployees}</h3>
            <span>Currently active</span>
          </div>
        </div>

        <div className="employee-stat-card inactive-stat">
          <div className="employee-stat-icon">
            <i className="bi bi-person-dash"></i>
          </div>
          <div>
            <p>Inactive Employees</p>
            <h3>{inactiveEmployees}</h3>
            <span>Currently inactive</span>
          </div>
        </div>

      </div>

      {/* Employee Form */}
      <div className="employee-card employee-form-card">

        <div className="employee-card-heading">
          <div>
            <h4>
              <i className="bi bi-person-plus-fill"></i>
              {editId !== null ? " Edit Employee" : " Add New Employee"}
            </h4>
            <p>Enter employee information below</p>
          </div>

          <span className="employee-form-tag">
            {editId !== null ? "EDIT MODE" : "NEW EMPLOYEE"}
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="employee-form-grid">

            <div className="employee-field">
              <label>Employee Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter employee name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />
            </div>

            <div className="employee-field">
              <label>Department</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
              >
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="DM">DM</option>
              </select>
            </div>

            <div className="employee-field">
              <label>Designation</label>
              <input
                type="text"
                name="designation"
                placeholder="Enter designation"
                value={form.designation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Employee Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

          </div>

          <div className="employee-form-actions">
            <button type="submit" className="employee-primary-btn">
              <i className={`bi ${editId !== null ? "bi-check-circle" : "bi-plus-circle"}`}></i>
              {editId !== null ? " Update Employee" : " Add Employee"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="employee-cancel-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

      </div>

      {/* Employee List */}
      <div className="employee-card employee-list-card">

        <div className="employee-list-heading">
          <div>
            <h4>Employee Directory</h4>
            <p>View and manage all your employees</p>
          </div>

          <span className="employee-count">
            {filteredEmployees.length} Employees
          </span>
        </div>

        {/* Search and Filter */}
        <div className="employee-toolbar">

          <div className="employee-search">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            className="employee-filter"
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
            <option value="DM">DM</option>
          </select>

          <button className="employee-reset-btn" onClick={resetFilters}>
            <i className="bi bi-arrow-counterclockwise"></i> Reset
          </button>

        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="employee-table">
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>CONTACT</th>
                <th>DEPARTMENT</th>
                <th>DESIGNATION</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {currentEmployees.map((employee) => (
                <tr key={employee.id}>

                  <td>
                    <div className="employee-profile">
                      <div className="employee-avatar">
                        {getInitials(employee.name)}
                      </div>
                      <div>
                        <strong>{employee.name}</strong>
                        <small>EMP-{String(employee.id).slice(-5)}</small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="employee-contact">
                      <span>{employee.email}</span>
                      <small>{employee.phone}</small>
                    </div>
                  </td>

                  <td>
                    <span className="department-badge">
                      {employee.department}
                    </span>
                  </td>

                  <td>{employee.designation}</td>

                  <td>
                    <span className={`employee-status ${
                      employee.status === "Active" ? "status-active" : "status-inactive"
                    }`}>
                      <span></span>
                      {employee.status}
                    </span>
                  </td>

                  <td>
                    <div className="employee-actions">
                      <button
                        className="employee-edit-btn"
                        onClick={() => handleEdit(employee)}
                        title="Edit Employee"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="employee-delete-btn"
                        onClick={() => handleDelete(employee.id)}
                        title="Delete Employee"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {currentEmployees.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="employee-empty">
                      <i className="bi bi-person-exclamation"></i>
                      <h5>No Employees Found</h5>
                      <p>Try changing your search or department filter.</p>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="employee-pagination">

          <p>
            Showing {filteredEmployees.length === 0 ? 0 : startIndex + 1}
            {" - "}
            {Math.min(startIndex + itemsPerPage, filteredEmployees.length)}
            {" of "}
            {filteredEmployees.length} employees
          </p>

          <div className="employee-page-buttons">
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

export default Employees;

