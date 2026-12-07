
import {
  Users,
  Package,
  Truck,
  Wallet,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const stats = [
    {
      title: "Total Customers",
      value: "250",
      icon: Users,
    },
    {
      title: "Total Products",
      value: "12",
      icon: Package,
    },
    {
      title: "Active Riders",
      value: "8",
      icon: Truck,
    },
    {
      title: "Today's Orders",
      value: "185",
      icon: ShoppingCart,
    },
    {
      title: "Revenue Today",
      value: "₹12,500",
      icon: Wallet,
    },
    {
      title: "Active Subscriptions",
      value: "120",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p>Worli Dairy Management</p>
          <h2>Admin Dashboard</h2>
        </div>
        <div className="admin-avatar">A</div>
      </header>

      <div className="admin-welcome">
        <h3>Welcome, Admin!</h3>
        <p>Here's an overview of your dairy business.</p>
      </div>

      <div className="admin-stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="admin-stat-card" key={item.title}>
              <div className="admin-stat-icon">
                <Icon size={23} />
              </div>

              <h3>{item.value}</h3>
              <p>{item.title}</p>
            </div>
          );
        })}
      </div>

      <section className="admin-overview">
        <h3>Today's Business Overview</h3>

        <div className="overview-row">
          <span>Delivered Orders</span>
          <strong>145</strong>
        </div>

        <div className="overview-row">
          <span>Pending Orders</span>
          <strong>30</strong>
        </div>

        <div className="overview-row">
          <span>Cancelled Orders</span>
          <strong>10</strong>
        </div>
      </section>

      <p className="admin-demo-note">
        Demo dashboard — sample figures only.
      </p>
    </div>
  );
}

export default AdminDashboard;
