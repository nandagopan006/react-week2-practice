import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  fontWeight: isActive ? "bold" : "normal",
});

function DashboardLayout() {
  return (
    <div style={{ display: "flex", gap: "40px" }}>
      <aside style={{ display: "flex", flexDirection: "column" }}>
        <h3>Dashboard</h3>
        <NavLink to="/dashboard" end style={linkStyle}>Overview</NavLink>
        <NavLink to="/dashboard/profile" style={linkStyle}>Profile</NavLink>
        <NavLink to="/dashboard/settings" style={linkStyle}>Settings</NavLink>
        <NavLink to="/dashboard/orders" style={linkStyle}>Orders</NavLink>
      </aside>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
