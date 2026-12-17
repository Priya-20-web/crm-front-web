
import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import "../styles/Reports.css";

function Reports() {
  const [period, setPeriod] = useState("6");

  const salesData = [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 6000 },
    { month: "Mar", sales: 5000 },
    { month: "Apr", sales: 8000 },
    { month: "May", sales: 7000 },
    { month: "Jun", sales: 9000 }
  ];

  const leadData = [
    { name: "New", value: 40 },
    { name: "Contacted", value: 25 },
    { name: "Interested", value: 20 },
    { name: "Converted", value: 10 },
    { name: "Lost", value: 5 }
  ];

  const employeeData = [
    { name: "Arun", completed: 15 },
    { name: "Priya", completed: 12 },
    { name: "Rahul", completed: 10 },
    { name: "Divya", completed: 8 }
  ];

  const COLORS = [
    "#3478f6",
    "#f4ad35",
    "#9561e8",
    "#20b779",
    "#e85b68"
  ];

  const reports = [
    {
      title: "Total Customers",
      value: 250,
      icon: "bi-people-fill",
      color: "customers"
    },
    {
      title: "Total Leads",
      value: 120,
      icon: "bi-person-lines-fill",
      color: "leads"
    },
    {
      title: "Total Revenue",
      value: "₹39,000",
      icon: "bi-currency-rupee",
      color: "revenue"
    },
    {
      title: "Completed Tasks",
      value: 65,
      icon: "bi-check-circle-fill",
      color: "completed"
    }
  ];

  const totalLeads = leadData.reduce(
    (total, lead) => total + lead.value,
    0
  );

  const convertedLeads =
    leadData.find((lead) => lead.name === "Converted")?.value || 0;

  const conversionRate = (
    (convertedLeads / totalLeads) * 100
  ).toFixed(1);

  const totalSales = salesData.reduce(
    (total, item) => total + item.sales,
    0
  );

  const totalEmployeeTasks = employeeData.reduce(
    (total, employee) => total + employee.completed,
    0
  );

  const visibleSales = salesData.slice(-Number(period));

  const exportCSV = () => {
    const rows = [
      ["CRM Business Report"],
      ["Report", "Value"],
      ["Total Customers", 250],
      ["Total Leads", 120],
      ["Total Revenue", 39000],
      ["Completed Tasks", 65],
      ["Lead Conversion Rate", conversionRate + "%"],
      ["Total Sales", totalSales],
      [],
      ["Month", "Sales"],
      ...salesData.map((item) => [item.month, item.sales])
    ];

    const csvContent = rows
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CRM_Report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">

      {/* HEADER BANNER */}
      <div className="reports-header">
        <div>
          <span className="reports-subtitle">CRM / ANALYTICS</span>
          <h2>Reports & Analytics</h2>
          <p>Monitor your business performance and track growth.</p>
        </div>

        <div className="reports-header-right">
          <div className="reports-header-icon">
            <i className="bi bi-bar-chart-line-fill"></i>
          </div>

          <button className="reports-export-btn" onClick={exportCSV}>
            <i className="bi bi-download"></i>
            Export CSV
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="reports-stats">
        {reports.map((item, index) => (
          <div className="report-stat-card" key={index}>
            <div>
              <p>{item.title}</p>
              <h3>{item.value}</h3>
              <span>Business overview</span>
            </div>

            <div className={`report-stat-icon ${item.color}`}>
              <i className={`bi ${item.icon}`}></i>
            </div>
          </div>
        ))}
      </div>

      {/* PERFORMANCE */}
      <div className="reports-performance">

        <div className="performance-card">
          <div className="performance-icon conversion-icon">
            <i className="bi bi-graph-up-arrow"></i>
          </div>

          <div className="performance-content">
            <p>Lead Conversion Rate</p>
            <h3>{conversionRate}%</h3>

            <div className="conversion-progress">
              <div
                style={{ width: `${conversionRate}%` }}
              ></div>
            </div>

            <small>Converted leads compared with total lead status values</small>
          </div>
        </div>

        <div className="performance-card">
          <div className="performance-icon employee-icon">
            <i className="bi bi-person-workspace"></i>
          </div>

          <div className="performance-content">
            <p>Employee Completed Tasks</p>
            <h3>{totalEmployeeTasks}</h3>
            <small>Tasks completed by all employees</small>
          </div>
        </div>

      </div>

      {/* SALES AND LEAD CHARTS */}
      <div className="reports-chart-grid">

        <div className="report-chart-card sales-chart-card">
          <div className="report-chart-heading">
            <div>
              <h4>Monthly Sales Report</h4>
              <p>Sales performance overview</p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="3">Last 3 Months</option>
              <option value="6">Last 6 Months</option>
            </select>
          </div>

          <div className="sales-total">
            <h3>₹{totalSales.toLocaleString("en-IN")}</h3>
            <span>Total recorded sales</span>
          </div>

          <div className="report-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={visibleSales}
                margin={{ top: 15, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eceef5"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9299a8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9299a8", fontSize: 11 }}
                />
                <Tooltip />
                <Bar
                  dataKey="sales"
                  name="Sales"
                  fill="#5148d8"
                  radius={[7, 7, 0, 0]}
                  barSize={35}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="report-chart-card">
          <div className="report-chart-heading">
            <div>
              <h4>Lead Status Report</h4>
              <p>Lead distribution by status</p>
            </div>
            <span className="chart-label">OVERVIEW</span>
          </div>

          <div className="report-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={leadData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={95}
                  innerRadius={48}
                  paddingAngle={3}
                  label
                >
                  {leadData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend
                  verticalAlign="bottom"
                  height={35}
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* EMPLOYEE PERFORMANCE */}
      <div className="report-chart-card employee-chart-card">

        <div className="report-chart-heading">
          <div>
            <h4>Employee Performance Report</h4>
            <p>Completed tasks by employee</p>
          </div>

          <span className="chart-label">TEAM PERFORMANCE</span>
        </div>

        <div className="employee-chart-area">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={employeeData}
              margin={{ top: 15, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#eceef5"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9299a8", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9299a8", fontSize: 11 }}
              />
              <Tooltip />
              <Bar
                dataKey="completed"
                name="Completed Tasks"
                fill="#20b779"
                radius={[7, 7, 0, 0]}
                barSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* BUSINESS SUMMARY */}
      <div className="business-summary-card">

        <div className="business-summary-heading">
          <div>
            <h4>Business Summary</h4>
            <p>Quick overview of your CRM data</p>
          </div>
          <i className="bi bi-briefcase-fill"></i>
        </div>

        <div className="business-summary-grid">

          <div className="business-summary-item">
            <span>Total Customers</span>
            <h3>250</h3>
          </div>

          <div className="business-summary-item">
            <span>Total Leads</span>
            <h3>{totalLeads}</h3>
          </div>

          <div className="business-summary-item">
            <span>Total Sales</span>
            <h3>₹{totalSales.toLocaleString("en-IN")}</h3>
          </div>

          <div className="business-summary-item">
            <span>Lead Conversion</span>
            <h3>{conversionRate}%</h3>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;
