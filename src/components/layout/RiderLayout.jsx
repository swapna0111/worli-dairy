
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  RefreshCw,
} from "lucide-react";
import "./RiderLayout.css";

function RiderLayout() {
  return (
    <>
      <div className="rider-content">
        <Outlet />
      </div>

      <nav className="rider-navigation">
        <NavLink to="/rider/dashboard">
          <LayoutDashboard size={21} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/rider/deliveries">
          <Package size={21} />
          <span>Deliveries</span>
        </NavLink>

        <NavLink to="/rider/sync">
          <RefreshCw size={21} />
          <span>Sync Status</span>
        </NavLink>
      </nav>
    </>
  );
}

export default RiderLayout;
