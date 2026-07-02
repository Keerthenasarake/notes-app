import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setSidebarOpen(!sidebarOpen)}>
        ☰ NeuroNote
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
