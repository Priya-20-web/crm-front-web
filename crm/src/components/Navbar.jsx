
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/customers": "Customers",
    "/leads": "Leads",
    "/employees": "Employees",
    "/tasks": "Tasks",
    "/reports": "Reports"
  };

  const pageTitle = pageTitles[location.pathname] || "Dashboard";

  const handleLogout = () => {
    sessionStorage.removeItem("crmLoggedIn");
    localStorage.removeItem("crmRemember");
    navigate("/login");
  };

  return (
    <nav className="top-navbar">

      <div className="navbar-left">
        <button
          className="menu-button"
          onClick={onMenuClick}
          title="Toggle Sidebar"
        >
          <i className="bi bi-list"></i>
        </button>

        <h5>{pageTitle}</h5>
      </div>

      <div className="navbar-right">

        <button className="notification-button">
          <i className="bi bi-bell"></i>
          <span className="notification-count">5</span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <span>Admin</span>
          <i className="bi bi-chevron-down"></i>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
          title="Logout"
        >
          <i className="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;



