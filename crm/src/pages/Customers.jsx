
import React, { useState } from "react";
import "../styles/Customers.css";

function Customers() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      email: "arun@gmail.com",
      phone: "9876543210",
      company: "ABC Technologies",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      phone: "9876543211",
      company: "XYZ Solutions",
      status: "Inactive"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "Active"
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const customersPerPage = 5;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "Active"
    });
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setCustomers((prev) =>
        prev.map((customer) =>
          customer.id === editId
            ? { ...customer, ...form }
            : customer
        )
      );
    } else {
      const newCustomer = {
        id: Date.now(),
        ...form
      };

      setCustomers((prev) => [...prev, newCustomer]);
    }

    resetForm();
    setCurrentPage(1);
  };

  const handleEdit = (customer) => {
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      status: customer.status || "Active"
    });

    setEditId(customer.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      setCustomers((prev) =>
        prev.filter((customer) => customer.id !== id)
      );

      if (editId === id) {
        resetForm();
      }
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(searchValue) ||
      customer.email.toLowerCase().includes(searchValue) ||
      customer.phone.includes(searchValue) ||
      customer.company.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" ||
      customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(
    filteredCustomers.length / customersPerPage
  );

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safeCurrentPage - 1) * customersPerPage;

  const currentCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + customersPerPage
  );

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => customer.status === "Inactive"
  ).length;

  return (
    <div className="customers-page">

      {/* Page Header */}
      <div className="customers-header">
        <div>
          <span className="header-label">CRM / CUSTOMERS</span>
          <h2>Customer Management</h2>
          <p>
            Manage your customers and build stronger relationships.
          </p>
        </div>

        <div className="customers-header-icon">
          <i className="bi bi-people-fill"></i>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="customer-stats">

        <div className="customer-stat-card total-card">
          <div>
            <p>Total Customers</p>
            <h3>{totalCustomers}</h3>
            <span>All registered customers</span>
          </div>
          <div className="stat-icon blue-icon">
            <i className="bi bi-people-fill"></i>
          </div>
        </div>

        <div className="customer-stat-card active-card">
          <div>
            <p>Active Customers</p>
            <h3>{activeCustomers}</h3>
            <span>Currently active customers</span>
          </div>
          <div className="stat-icon green-icon">
            <i className="bi bi-person-check-fill"></i>
          </div>
        </div>

        <div className="customer-stat-card inactive-card">
          <div>
            <p>Inactive Customers</p>
            <h3>{inactiveCustomers}</h3>
            <span>Currently inactive customers</span>
          </div>
          <div className="stat-icon gray-icon">
            <i className="bi bi-person-dash-fill"></i>
          </div>
        </div>

      </div>

      {/* Add / Edit Customer */}
      <div className="customer-form-card">

        <div className="section-heading">
          <div className="section-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>

          <div>
            <h5>
              {editId !== null ? "Edit Customer" : "Add New Customer"}
            </h5>
            <p>Enter customer details below</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="customer-form-grid">

            <div className="form-group-custom">
              <label>Customer Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter customer name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-custom">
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

            <div className="form-group-custom">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-custom">
              <label>Company Name</label>
              <input
                type="text"
                name="company"
                placeholder="Enter company name"
                value={form.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-custom">
              <label>Customer Status</label>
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

          <div className="form-actions">
            <button type="submit" className="add-customer-btn">
              <i className={`bi ${editId !== null ? "bi-check-circle" : "bi-plus-circle"}`}></i>
              {editId !== null ? "Update Customer" : "Add Customer"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Customer List */}
      <div className="customer-list-card">

        <div className="customer-list-header">
          <div>
            <h5>Customer Directory</h5>
            <p>View and manage all your customers</p>
          </div>

          <div className="customer-count">
            <i className="bi bi-people"></i>
            {filteredCustomers.length} Customers
          </div>
        </div>

        {/* Search and Filter */}
        <div className="customer-toolbar">

          <div className="customer-search">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search by name, email, phone..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="customer-filter">
            <i className="bi bi-funnel"></i>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Customers</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="customer-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Email Address</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentCustomers.map((customer) => (
                <tr key={customer.id}>

                  <td className="customer-id">#{customer.id}</td>

                  <td>
                    <div className="customer-name-cell">
                      <div className="customer-avatar">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>
                      <span>{customer.name}</span>
                    </div>
                  </td>

                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.company}</td>

                  <td>
                    <span
                      className={`customer-status ${
                        customer.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <div className="customer-actions">
                      <button
                        className="edit-action"
                        onClick={() => handleEdit(customer)}
                        title="Edit Customer"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="delete-action"
                        onClick={() => handleDelete(customer.id)}
                        title="Delete Customer"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-customers">
                    <i className="bi bi-person-x"></i>
                    <p>No customers found</p>
                    <span>Try changing your search or filter</span>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Pagination */}
        <div className="customer-pagination">

          <span>
            Showing {filteredCustomers.length === 0 ? 0 : startIndex + 1}
            {" "}to{" "}
            {Math.min(
              startIndex + customersPerPage,
              filteredCustomers.length
            )}
            {" "}of {filteredCustomers.length} customers
          </span>

          <div className="pagination-buttons">
            <button
              disabled={safeCurrentPage === 1}
              onClick={() => setCurrentPage(safeCurrentPage - 1)}
            >
              <i className="bi bi-chevron-left"></i>
              Previous
            </button>

            <span>
              {safeCurrentPage} / {Math.max(totalPages, 1)}
            </span>

            <button
              disabled={
                totalPages === 0 ||
                safeCurrentPage >= totalPages
              }
              onClick={() => setCurrentPage(safeCurrentPage + 1)}
            >
              Next
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Customers;
