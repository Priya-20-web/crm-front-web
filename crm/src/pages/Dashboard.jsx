
import React from "react";
import "../styles/Dashboard.css";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const salesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 6000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 8000 },
  { month: "May", sales: 7000 },
  { month: "Jun", sales: 9000 }
];

function Dashboard() {

  const customers = [
    { id: 1, name: "Arun Kumar", email: "arun@gmail.com", status: "Active" },
    { id: 2, name: "Priya", email: "priya@gmail.com", status: "Active" },
    { id: 3, name: "Rahul", email: "rahul@gmail.com", status: "Pending" },
    { id: 4, name: "Divya", email: "divya@gmail.com", status: "Active" }
  ];

  const leads = [
    { id: 1, name: "Arun Kumar", source: "Website", status: "New" },
    { id: 2, name: "Priya", source: "Instagram", status: "Contacted" },
    { id: 3, name: "Rahul", source: "Referral", status: "Interested" }
  ];

  const stats = [
    { title: "Total Customers", count: "250", icon: "bi-people-fill", color: "blue", change: "+12%" },
    { title: "Total Leads", count: "120", icon: "bi-person-lines-fill", color: "green", change: "+8%" },
    { title: "Employees", count: "35", icon: "bi-person-badge-fill", color: "orange", change: "+5%" },
    { title: "Total Tasks", count: "85", icon: "bi-list-task", color: "red", change: "12 Pending" }
  ];

  const quickActions = [
    { title: "Add Customer", icon: "bi-person-plus-fill", color: "blue", path: "/customers" },
    { title: "Add Lead", icon: "bi-person-lines-fill", color: "green", path: "/leads" },
    { title: "View Employees", icon: "bi-people-fill", color: "orange", path: "/employees" },
    { title: "Manage Tasks", icon: "bi-list-check", color: "purple", path: "/tasks" }
  ];

  return (
    <div className="dashboard-container">

      {/* Welcome Banner */}
      <div className="dashboard-banner">
        <div>
          <span className="banner-tag">CRM MANAGEMENT SYSTEM</span>
          <h2>Welcome to CRM Dashboard!</h2>
          <p>Manage your customers, track leads and grow your business smarter.</p>
        </div>

        <div className="banner-icon">
          <i className="bi bi-bar-chart-line-fill"></i>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="row g-3 mb-4">
        {stats.map((item, index) => (
          <div className="col-md-6 col-lg-3" key={index}>
            <div className="stat-card">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="stat-title">{item.title}</p>
                  <h3 className="stat-count">{item.count}</h3>
                  <span className="stat-change">{item.change}</span>
                </div>

                <div className={`stat-icon stat-${item.color}`}>
                  <i className={`bi ${item.icon}`}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h5>Quick Actions</h5>

        <div className="row g-3">
          {quickActions.map((item, index) => (
            <div className="col-6 col-md-3" key={index}>
              <a href={item.path} className="quick-action">
                <div className={`quick-action-icon action-${item.color}`}>
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <span>{item.title}</span>
                <i className="bi bi-arrow-up-right action-arrow"></i>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Sales Chart */}
      <div className="dashboard-section">
        <div className="section-heading">
          <div>
            <h5>Sales Overview</h5>
            <p>Monthly sales performance</p>
          </div>
          <span className="chart-label">2026</span>
        </div>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Sales"]} />
              <Bar dataKey="sales" fill="#4f46e5" radius={[7, 7, 0, 0]} barSize={38} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Customers */}
      <div className="dashboard-section">
        <div className="section-heading">
          <div>
            <h5>Recent Customers</h5>
            <p>Latest customer information</p>
          </div>
          <a href="/customers" className="view-all-link">View All</a>
        </div>

        <div className="table-responsive">
          <table className="table table-hover customer-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>
                    <span className="customer-avatar">
                      {customer.name.charAt(0)}
                    </span>
                    <span className="customer-name">{customer.name}</span>
                  </td>
                  <td>{customer.email}</td>
                  <td>
                    <span className={`badge ${
                      customer.status === "Active"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="dashboard-section">
        <div className="section-heading">
          <div>
            <h5>Recent Leads</h5>
            <p>Latest lead activities</p>
          </div>
          <a href="/leads" className="view-all-link">View All</a>
        </div>

        <div className="table-responsive">
          <table className="table table-hover customer-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Lead Name</th>
                <th>Source</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.id}</td>
                  <td className="customer-name">{lead.name}</td>
                  <td>{lead.source}</td>
                  <td>
                    <span className="lead-status">{lead.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;

