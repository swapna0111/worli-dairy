import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  ShoppingBag,
  CalendarDays,
  Settings,
  Wallet,
  CalendarRange,
  ClipboardList,
} from "lucide-react";
import "./ConsumerLayout.css";

function ConsumerLayout() {
  return (
    <>
      <div className="consumer-content">
        <Outlet />
      </div>

      <nav className="consumer-navigation">
        <NavLink to="/consumer/dashboard">
          <Home size={21} />
          <span>Home</span>
        </NavLink>

        <NavLink to="/consumer/products">
          <ShoppingBag size={21} />
          <span>Products</span>
        </NavLink>

        <NavLink to="/consumer/subscription">
          <CalendarDays size={21} />
          <span>Subscription</span>
        </NavLink>

        <NavLink to="/consumer/delivery-settings">
          <Settings size={21} />
          <span>Settings</span>
        </NavLink>
        <NavLink to="/consumer/wallet">
          <Wallet size={21} />
          <span>Wallet</span>
        </NavLink>
        <NavLink to="/consumer/delivery-calendar">
         <CalendarRange size={21} />
        <span>Calendar</span>
        </NavLink>
        <NavLink to="/consumer/delivery-instructions">
          <ClipboardList size={21} />
          <span>Instructions</span>
        </NavLink>
      </nav>
    </>
  );
}

export default ConsumerLayout;