
import { useState } from "react";
import "./App.css";

const products = [
  { name: "A2 Cow Milk", size: "500 ml", price: 40, icon: "🥛" },
  { name: "A2 Buffalo Milk", size: "500 ml", price: 45, icon: "🥛" },
  { name: "Fresh Curd", size: "500 g", price: 35, icon: "🥣" },
  { name: "A2 Bilona Ghee", size: "200 ml", price: 450, icon: "🧈" },
  { name: "Buffalo Paneer", size: "200 g", price: 90, icon: "🧀" },
  { name: "White Butter", size: "100 g", price: 80, icon: "🧈" },
];

function App() {
  const [role, setRole] = useState("Consumer");

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">🥛</span>
          <div>
            <h2>Worli Dairy</h2>
            <p>Freshness delivered</p>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        {["Consumer", "Rider", "Admin"].map((item) => (
          <button
            key={item}
            className={`nav-item ${role === item ? "active" : ""}`}
            onClick={() => setRole(item)}
          >
            <span>
              {item === "Consumer" ? "🛒" : item === "Rider" ? "🛵" : "📊"}
            </span>
            {item}
          </button>
        ))}

        <div className="sidebar-footer">
          <span className="avatar">S</span>
          <div>
            <strong>Swapna</strong>
            <p>{role} account</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORLI DAIRY / {role.toUpperCase()}</p>
            <h1>{role} Dashboard</h1>
          </div>
          <div className="topbar-right">
            <span className="status-dot"></span>
            <span>System online</span>
          </div>
        </header>

        {role === "Consumer" && (
          <section>
            <div className="welcome-banner">
              <div>
                <p className="eyebrow">FRESH EVERY DAY</p>
                <h2>Good food. Better mornings.</h2>
                <p>Manage your daily dairy needs in one place.</p>
                <button className="primary-button">Explore products</button>
              </div>
              <div className="banner-emoji">🥛</div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <p>Wallet balance</p>
                <h2>₹500.00</h2>
                <span>Available balance</span>
              </div>
              <div className="stat-card">
                <p>Active subscriptions</p>
                <h2>2</h2>
                <span>Daily deliveries</span>
              </div>
              <div className="stat-card">
                <p>Next delivery</p>
                <h2>Tomorrow</h2>
                <span>Before 7:00 AM</span>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Our products</h2>
                <p>Fresh dairy products for your family</p>
              </div>
              <span className="product-count">6 products</span>
            </div>

            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image">{product.icon}</div>
                  <h3>{product.name}</h3>
                  <p>{product.size}</p>
                  <div className="product-bottom">
                    <strong>₹{product.price}</strong>
                    <button className="add-button">+ Add</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {role === "Rider" && (
          <section className="role-panel">
            <div className="section-heading">
              <div>
                <h2>Today's deliveries</h2>
                <p>Your route and delivery tasks will appear here.</p>
              </div>
            </div>
            <div className="empty-state">
              <span>🛵</span>
              <h3>Rider workspace</h3>
              <p>Next, we will build route stops, delivery status and proof of delivery.</p>
            </div>
          </section>
        )}

        {role === "Admin" && (
          <section className="role-panel">
            <div className="section-heading">
              <div>
                <h2>Admin overview</h2>
                <p>Manage dairy operations from one dashboard.</p>
              </div>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <p>Total customers</p>
                <h2>20</h2>
                <span>Seed customers</span>
              </div>
              <div className="stat-card">
                <p>Active riders</p>
                <h2>2</h2>
                <span>Assigned riders</span>
              </div>
              <div className="stat-card">
                <p>Products</p>
                <h2>6</h2>
                <span>Available products</span>
              </div>
            </div>
            <div className="empty-state">
              <span>📊</span>
              <h3>Admin workspace</h3>
              <p>Next, we will add product, customer, order and rider management.</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
