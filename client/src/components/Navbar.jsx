import "./Navbar.css";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setSidebarOpen(!sidebarOpen)}>
        ☰ NeuroNote
      </div>

      <button className="logout-btn">Logout</button>
    </nav>
  );
}

export default Navbar;
