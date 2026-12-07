
import { useState } from "react";
import {
  Users,
  Search,
  Phone,
  MapPin,
  UserCheck,
  UserX,
} from "lucide-react";

// @ts-expect-error: CSS side-effect imports are handled by the Vite build configuration.
import "./AdminCustomers.css";

function AdminCustomers() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      phone: "9876543210",
      address: "Worli, Mumbai",
      subscription: "Daily",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Patel",
      phone: "9876543211",
      address: "Prabhadevi, Mumbai",
      subscription: "Alternate Days",
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Kumar",
      phone: "9876543212",
      address: "Lower Parel, Mumbai",
      subscription: "Weekdays",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Sneha Reddy",
      phone: "9876543213",
      address: "Dadar, Mumbai",
      subscription: "Daily",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setCustomers((previous) =>
      previous.map((customer) =>
        customer.id === id
          ? {
              ...customer,
              status:
                customer.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : customer
      )
    );
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.phone.includes(search)
  );

  const activeCount = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  return (
    <div className="admin-customers">
      <header className="customers-header">
        <div>
          <h2>Customer Management</h2>
          <p>View and manage dairy customers.</p>
        </div>
        <Users size={28} />
      </header>

      <div className="customer-summary">
        <div>
          <span>Total Customers</span>
          <h3>{customers.length}</h3>
        </div>
        <div>
          <span>Active Customers</span>
          <h3>{activeCount}</h3>
        </div>
      </div>

      <div className="customer-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search name or mobile number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h3 className="customer-list-title">
        All Customers ({filteredCustomers.length})
      </h3>

      {filteredCustomers.length === 0 ? (
        <p className="no-customers">No customers found.</p>
      ) : (
        filteredCustomers.map((customer) => (
          <div className="customer-card" key={customer.id}>
            <div className="customer-card-top">
              <div className="customer-avatar">
                {customer.name.charAt(0)}
              </div>

              <div className="customer-main-info">
                <h3>{customer.name}</h3>
                <span
                  className={
                    customer.status === "Active"
                      ? "customer-active"
                      : "customer-inactive"
                  }
                >
                  {customer.status}
                </span>
              </div>
            </div>

            <div className="customer-details">
              <p><Phone size={15} /> {customer.phone}</p>
              <p><MapPin size={15} /> {customer.address}</p>
              <p><Users size={15} /> {customer.subscription}</p>
            </div>

            <button
              className="customer-status-btn"
              onClick={() => toggleStatus(customer.id)}
            >
              {customer.status === "Active" ? (
                <>
                  <UserX size={16} /> Deactivate
                </>
              ) : (
                <>
                  <UserCheck size={16} /> Activate
                </>
              )}
            </button>
          </div>
        ))
      )}

      <p className="customer-demo-note">
        Demo only: customer information is currently stored in React state.
      </p>
    </div>
  );
}

export default AdminCustomers;
