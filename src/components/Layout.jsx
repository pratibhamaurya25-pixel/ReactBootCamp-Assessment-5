import { NavLink, Outlet } from "react-router-dom";
import "./layout.css";

function Layout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1>Cryptocurrency Info</h1>
      </header>
      <nav className="navbar">
        <NavLink to="/">Dashboard</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
