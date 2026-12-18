
import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar({ isOpen }) {
  const navItems = [
    { name: "Dashboard", path: "/", icon: "bi-speedometer2" },
    { name: "Customers", path: "/customers", icon: "bi-people" },
    { name: "Leads", path: "/leads", icon: "bi-person-lines-fill" },
    { name: "Employees", path: "/employees", icon: "bi-person-badge" },
    { name: "Tasks", path: "/tasks", icon: "bi-list-task" },
    { name: "Reports", path: "/reports", icon: "bi-bar-chart-line" },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "show-sidebar" : "hide-sidebar"}`}>

      {/* Brand Section */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <i className="bi bi-buildings-fill"></i>
        </div>

        <div>
          <h4>CLIENTFLOW</h4>
          <span>CRM MANAGEMENT</span>
        </div>
      </div>

      {/* Menu Heading */}
      <div className="sidebar-menu-heading">
        MAIN MENU
      </div>

      {/* Navigation */}
      <ul className="nav flex-column sidebar-menu">
        {navItems.map((item) => (
          <li className="nav-item" key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
              {item.path === "/" && (
                <span className="sidebar-home-dot"></span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Bottom Section */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">
          <i className="bi bi-shield-check"></i>
        </div>
        <div>
          <strong>CRM PRO</strong>
          <span>Version 1.0.0</span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
