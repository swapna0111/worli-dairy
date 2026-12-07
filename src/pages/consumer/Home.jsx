
import {
  Milk,
  Wallet,
  CalendarDays,
  Clock,
  Plus,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import "./Home.css";

function Home() {
  const customerName = "Swapna";

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="greeting">Good morning,</p>
          <h1>{customerName} 👋</h1>
        </div>
        <div className="profile-avatar">S</div>
      </header>

      <section className="delivery-banner">
        <div>
          <span className="status-label">
            <CheckCircle2 size={15} /> Today's delivery
          </span>
          <h2>Your milk is delivered!</h2>
          <p>Have a fresh and happy day.</p>
        </div>
        <Milk size={65} />
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon milk-icon">
            <Milk size={22} />
          </div>
          <p>Daily quantity</p>
          <h2>1.5 Litres</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon wallet-icon">
            <Wallet size={22} />
          </div>
          <p>Wallet balance</p>
          <h2>₹850.00</h2>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Tomorrow's delivery</h2>
          <CalendarDays size={20} />
        </div>

        <div className="tomorrow-card">
          <div className="product-circle">
            <Milk size={28} />
          </div>
          <div className="delivery-info">
            <h3>Fresh Cow Milk</h3>
            <p>1.5 Litres · Tomorrow, 7 Dec</p>
          </div>
          <span className="delivery-price">₹90</span>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Quick actions</h2>
        </div>

        <div className="quick-actions">
          <button type="button">
            <Plus size={22} />
            <span>Add product</span>
          </button>
          <button type="button">
            <CalendarDays size={22} />
            <span>Skip delivery</span>
          </button>
          <button type="button">
            <Wallet size={22} />
            <span>Recharge wallet</span>
          </button>
          <button type="button">
            <Clock size={22} />
            <span>My schedule</span>
          </button>
        </div>
      </section>

      <section className="dashboard-section address-card">
        <MapPin size={21} />
        <div>
          <h3>Delivery address</h3>
          <p>Home · Your saved delivery address</p>
        </div>
        <ArrowRight size={19} />
      </section>

      <nav className="bottom-nav">
        
      </nav>
    </div>
  );
}

export default Home;
