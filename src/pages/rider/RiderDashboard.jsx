
import {
  Truck,
  MapPin,
  Package,
  CheckCircle,
  Clock,
  Navigation,
} from "lucide-react";
import "./RiderDashboard.css";

function RiderDashboard() {
  const rider = {
    name: "Ramesh",
    route: "Worli - Route 01",
    totalDeliveries: 45,
    completed: 28,
    pending: 17,
  };

  return (
    <div className="rider-dashboard">
      <header className="rider-header">
        <div>
          <p>Good Morning,</p>
          <h2>{rider.name} 👋</h2>
          <span>{rider.route}</span>
        </div>
        <div className="rider-avatar">R</div>
      </header>

      <div className="rider-status">
        <span className="status-dot"></span>
        Today's Delivery Route
      </div>

      <div className="rider-stats">
        <div className="rider-stat-card">
          <Package />
          <h3>{rider.totalDeliveries}</h3>
          <p>Total Orders</p>
        </div>

        <div className="rider-stat-card completed-card">
          <CheckCircle />
          <h3>{rider.completed}</h3>
          <p>Completed</p>
        </div>

        <div className="rider-stat-card pending-card">
          <Clock />
          <h3>{rider.pending}</h3>
          <p>Pending</p>
        </div>
      </div>

      <div className="rider-progress">
        <div className="progress-heading">
          <h3>Delivery Progress</h3>
          <strong>
            {Math.round(
              (rider.completed / rider.totalDeliveries) * 100
            )}%
          </strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${(rider.completed / rider.totalDeliveries) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="rider-route-card">
        <div>
          <MapPin />
          <div>
            <h3>My Assigned Route</h3>
            <p>{rider.route}</p>
          </div>
        </div>

        <button
          onClick={() =>
            window.open(
              "https://www.google.com/maps",
              "_blank"
            )
          }
        >
          <Navigation size={17} />
          View Map
        </button>
      </div>

      <div className="rider-next-delivery">
        <h3>Next Delivery</h3>
        <p>Customer: Priya Sharma</p>
        <p>Address: Worli, Mumbai</p>
        <p>Product: Cow Milk - 1 Litre</p>
        <p>Quantity: 2 Packets</p>
      </div>
    </div>
  );
}

export default RiderDashboard;
