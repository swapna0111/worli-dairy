
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Users,
  Bike,
  Menu,
} from "lucide-react";
import "./AdminLayout.css";

function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <h2>🥛 Worli Dairy</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-sidebar-menu">
          <NavLink to="/admin/dashboard">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/products">
            <Package size={19} />
            <span>Products</span>
          </NavLink>

          <NavLink to="/admin/customers">
            <Users size={19} />
            <span>Customers</span>
          </NavLink>

          <NavLink to="/admin/riders">
            <Bike size={19} />
            <span>Riders</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <p>Worli Dairy Management</p>
        </div>
      </aside>

      <main className="admin-main-content">
        <header className="admin-topbar">
          <h3>Administration</h3>
          <span>Admin</span>
        </header>

        <div className="admin-page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
