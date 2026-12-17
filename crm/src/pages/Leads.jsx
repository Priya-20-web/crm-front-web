
import React, { useState } from "react";
import "../styles/Leads.css";

function Leads() {
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      email: "arun@gmail.com",
      phone: "9876543210",
      source: "Website",
      status: "New",
      followUpDate: "2026-12-12"
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      phone: "9876543211",
      source: "Instagram",
      status: "Contacted",
      followUpDate: "2026-12-15"
    },
    {
      id: 3,
      name: "Karthik",
      email: "karthik@gmail.com",
      phone: "9876543212",
      source: "Referral",
      status: "Converted",
      followUpDate: ""
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Website",
    status: "New",
    followUpDate: ""
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const leadsPerPage = 5;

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
      source: "Website",
      status: "New",
      followUpDate: ""
    });
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === editId ? { ...lead, ...form } : lead
        )
      );
    } else {
      const newLead = {
        id: Date.now(),
        ...form
      };
      setLeads((prev) => [...prev, newLead]);
    }

    resetForm();
    setCurrentPage(1);
  };

  const handleEdit = (lead) => {
    setForm({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      source: lead.source,
      status: lead.status,
      followUpDate: lead.followUpDate || ""
    });

    setEditId(lead.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      setLeads((prev) => prev.filter((lead) => lead.id !== id));

      if (editId === id) {
        resetForm();
      }
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      lead.name.toLowerCase().includes(searchValue) ||
      lead.email.toLowerCase().includes(searchValue) ||
      lead.phone.includes(searchValue) ||
      lead.source.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safeCurrentPage - 1) * leadsPerPage;

  const currentLeads = filteredLeads.slice(
    startIndex,
    startIndex + leadsPerPage
  );

  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const contactedLeads = leads.filter(
    (lead) => lead.status === "Contacted"
  ).length;

  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

  const lostLeads = leads.filter(
    (lead) => lead.status === "Lost"
  ).length;

  const getStatusClass = (status) => {
    switch (status) {
      case "New":
        return "lead-status-new";
      case "Contacted":
        return "lead-status-contacted";
      case "Interested":
        return "lead-status-interested";
      case "Qualified":
        return "lead-status-qualified";
      case "Converted":
        return "lead-status-converted";
      case "Lost":
        return "lead-status-lost";
      default:
        return "lead-status-default";
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not scheduled";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="leads-page">

      {/* Page Header */}
      <div className="leads-header">
        <div>
          <span className="leads-header-label">CRM / LEADS</span>
          <h2>Lead Management</h2>
          <p>Track, manage and convert your potential customers.</p>
        </div>

        <div className="leads-header-icon">
          <i className="bi bi-person-lines-fill"></i>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="leads-stats">

        <div className="lead-stat-card total-leads-card">
          <div>
            <p>Total Leads</p>
            <h3>{totalLeads}</h3>
            <span>All registered leads</span>
          </div>
          <div className="lead-stat-icon lead-blue-icon">
            <i className="bi bi-people-fill"></i>
          </div>
        </div>

        <div className="lead-stat-card new-leads-card">
          <div>
            <p>New Leads</p>
            <h3>{newLeads}</h3>
            <span>Recently generated leads</span>
          </div>
          <div className="lead-stat-icon lead-purple-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>
        </div>

        <div className="lead-stat-card contacted-leads-card">
          <div>
            <p>Contacted Leads</p>
            <h3>{contactedLeads}</h3>
            <span>Leads contacted</span>
          </div>
          <div className="lead-stat-icon lead-orange-icon">
            <i className="bi bi-telephone-fill"></i>
          </div>
        </div>

        <div className="lead-stat-card converted-leads-card">
          <div>
            <p>Converted Leads</p>
            <h3>{convertedLeads}</h3>
            <span>Successfully converted</span>
          </div>
          <div className="lead-stat-icon lead-green-icon">
            <i className="bi bi-check-circle-fill"></i>
          </div>
        </div>

        <div className="lead-stat-card lost-leads-card">
          <div>
            <p>Lost Leads</p>
            <h3>{lostLeads}</h3>
            <span>Leads not converted</span>
          </div>
          <div className="lead-stat-icon lead-red-icon">
            <i className="bi bi-person-x-fill"></i>
          </div>
        </div>

      </div>

      {/* Add / Edit Lead Form */}
      <div className="lead-form-card">

        <div className="lead-section-heading">
          <div className="lead-section-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>
          <div>
            <h5>{editId !== null ? "Edit Lead" : "Add New Lead"}</h5>
            <p>Enter lead information and follow-up details</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="lead-form-grid">

            <div className="lead-form-group">
              <label>Lead Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter lead name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lead-form-group">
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

            <div className="lead-form-group">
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

            <div className="lead-form-group">
              <label>Lead Source</label>
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
              >
                <option value="Website">Website</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="Referral">Referral</option>
                <option value="Advertisement">Advertisement</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </div>

            <div className="lead-form-group">
              <label>Lead Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Qualified">Qualified</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

            <div className="lead-form-group">
              <label>Follow-up Date</label>
              <input
                type="date"
                name="followUpDate"
                value={form.followUpDate}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="lead-form-actions">
            <button type="submit" className="lead-submit-btn">
              <i className={`bi ${editId !== null ? "bi-check-circle" : "bi-plus-circle"}`}></i>
              {editId !== null ? "Update Lead" : "Add Lead"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="lead-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Lead Directory */}
      <div className="lead-list-card">

        <div className="lead-list-header">
          <div>
            <h5>Lead Directory</h5>
            <p>View and manage your potential customers</p>
          </div>

          <div className="lead-count">
            <i className="bi bi-person-lines-fill"></i>
            {filteredLeads.length} Leads
          </div>
        </div>

        {/* Search and Filter */}
        <div className="lead-toolbar">

          <div className="lead-search">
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

          <div className="lead-filter">
            <i className="bi bi-funnel"></i>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Leads</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Interested">Interested</option>
              <option value="Qualified">Qualified</option>
              <option value="Converted">Converted</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

        </div>

        {/* Leads Table */}
        <div className="table-responsive">
          <table className="leads-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Lead Name</th>
                <th>Email Address</th>
                <th>Phone</th>
                <th>Source</th>
                <th>Status</th>
                <th>Follow-up</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentLeads.map((lead) => (
                <tr key={lead.id}>

                  <td className="lead-id">#{lead.id}</td>

                  <td>
                    <div className="lead-name-cell">
                      <div className="lead-avatar">
                        {lead.name.charAt(0).toUpperCase()}
                      </div>
                      <span>{lead.name}</span>
                    </div>
                  </td>

                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>
                    <span className="lead-source">
                      {lead.source}
                    </span>
                  </td>

                  <td>
                    <span className={`lead-status ${getStatusClass(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>

                  <td className="lead-date">
                    <i className="bi bi-calendar3"></i>
                    {formatDate(lead.followUpDate)}
                  </td>

                  <td>
                    <div className="lead-actions">
                      <button
                        className="lead-edit-btn"
                        onClick={() => handleEdit(lead)}
                        title="Edit Lead"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="lead-delete-btn"
                        onClick={() => handleDelete(lead.id)}
                        title="Delete Lead"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan="8" className="lead-empty-state">
                    <i className="bi bi-person-x"></i>
                    <p>No leads found</p>
                    <span>Try changing your search or status filter</span>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Pagination */}
        <div className="lead-pagination">

          <span>
            Showing {filteredLeads.length === 0 ? 0 : startIndex + 1}
            {" "}to{" "}
            {Math.min(
              startIndex + leadsPerPage,
              filteredLeads.length
            )}
            {" "}of {filteredLeads.length} leads
          </span>

          <div className="lead-pagination-buttons">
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

export default Leads;


