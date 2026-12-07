
import { useState } from "react";
import {
  Bike,
  Search,
  Phone,
  MapPin,
  UserCheck,
  UserX,
} from "lucide-react";

// @ts-expect-error: CSS side-effect imports are handled by the Vite build configuration.
import "./AdminRiders.css";

function AdminRiders() {
  const [riders, setRiders] = useState([
    {
      id: 1,
      name: "Ramesh Kumar",
      phone: "9876500011",
      route: "Worli Route 01",
      deliveries: 45,
      status: "Active",
    },
    {
      id: 2,
      name: "Suresh Patel",
      phone: "9876500012",
      route: "Prabhadevi Route 02",
      deliveries: 38,
      status: "Active",
    },
    {
      id: 3,
      name: "Arjun Reddy",
      phone: "9876500013",
      route: "Lower Parel Route 03",
      deliveries: 0,
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setRiders((previous) =>
      previous.map((rider) =>
        rider.id === id
          ? {
              ...rider,
              status:
                rider.status === "Active" ? "Inactive" : "Active",
            }
          : rider
      )
    );
  };

  const filteredRiders = riders.filter(
    (rider) =>
      rider.name.toLowerCase().includes(search.toLowerCase()) ||
      rider.phone.includes(search) ||
      rider.route.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = riders.filter(
    (rider) => rider.status === "Active"
  ).length;

  return (
    <div className="admin-riders">
      <header className="riders-header">
        <div>
          <h2>Rider Management</h2>
          <p>Manage delivery riders and assigned routes.</p>
        </div>
        <Bike size={29} />
      </header>

      <div className="rider-summary">
        <div>
          <span>Total Riders</span>
          <h3>{riders.length}</h3>
        </div>
        <div>
          <span>Active Riders</span>
          <h3>{activeCount}</h3>
        </div>
      </div>

      <div className="rider-search">
        <Search size={19} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search rider, phone or route"
        />
      </div>

      <h3 className="rider-list-title">
        All Riders ({filteredRiders.length})
      </h3>

      {filteredRiders.length === 0 ? (
        <p className="no-riders">No riders found.</p>
      ) : (
        filteredRiders.map((rider) => (
          <div className="rider-card" key={rider.id}>
            <div className="rider-card-heading">
              <div className="rider-avatar">
                <Bike size={22} />
              </div>

              <div>
                <h3>{rider.name}</h3>
                <span
                  className={
                    rider.status === "Active"
                      ? "rider-active"
                      : "rider-inactive"
                  }
                >
                  {rider.status}
                </span>
              </div>
            </div>

            <div className="rider-details">
              <p><Phone size={15} /> {rider.phone}</p>
              <p><MapPin size={15} /> {rider.route}</p>
              <p>
                <Bike size={15} />
                {rider.deliveries} deliveries completed
              </p>
            </div>

            <button
              className="rider-status-btn"
              onClick={() => toggleStatus(rider.id)}
            >
              {rider.status === "Active" ? (
                <>
                  <UserX size={16} /> Deactivate Rider
                </>
              ) : (
                <>
                  <UserCheck size={16} /> Activate Rider
                </>
              )}
            </button>
          </div>
        ))
      )}

      <p className="rider-demo-note">
        Demo only: rider information is currently stored in React state.
      </p>
    </div>
  );
}

export default AdminRiders;
