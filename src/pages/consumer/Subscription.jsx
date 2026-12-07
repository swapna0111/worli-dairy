
import { useState } from "react";
import { Milk, CalendarDays, Clock, CheckCircle2 } from "lucide-react";
import "./Subscription.css";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Subscription() {
  const [product, setProduct] = useState("Cow Milk");
  const [quantity, setQuantity] = useState("500");
  const [frequency, setFrequency] = useState("Daily");
  const [selectedDays, setSelectedDays] = useState([
    "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun",
  ]);
  const [startDate, setStartDate] = useState("");
  const [message, setMessage] = useState("");

  const prices = {
    "Cow Milk": 120,
    "Buffalo Milk": 140,
    "Toned Milk": 64,
  };

  const pricePerLitre = prices[product];
  const dailyCost = (pricePerLitre * Number(quantity)) / 1000;

  const toggleDay = (day) => {
    setSelectedDays((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
  };

  const handleSubscription = (e) => {
    e.preventDefault();

    if (!startDate) {
      setMessage("Please select a subscription start date.");
      return;
    }

    if (frequency === "Selected weekdays" && selectedDays.length === 0) {
      setMessage("Please select at least one delivery day.");
      return;
    }

    const schedule =
      frequency === "Selected weekdays"
        ? selectedDays.join(", ")
        : frequency;

    setMessage(
      `Subscription created! ${quantity} ml ${product}, ${schedule}, starting ${startDate}.`
    );
  };

  return (
    <main className="subscription-page">
      <header className="subscription-header">
        <div className="subscription-icon">
          <Milk size={28} />
        </div>
        <div>
          <h1>My Subscription</h1>
          <p>Manage your daily milk delivery</p>
        </div>
      </header>

      <form className="subscription-form" onSubmit={handleSubscription}>
        <section className="subscription-section">
          <h2>1. Select your product</h2>

          <label htmlFor="product">Milk type</label>
          <select
            id="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
          >
            <option>Cow Milk</option>
            <option>Buffalo Milk</option>
            <option>Toned Milk</option>
          </select>
        </section>

        <section className="subscription-section">
          <h2>2. Choose quantity</h2>

          <div className="quantity-options">
            {["250", "500", "1000", "1500", "2000"].map((amount) => (
              <button
                type="button"
                key={amount}
                className={quantity === amount ? "selected" : ""}
                onClick={() => setQuantity(amount)}
              >
                {Number(amount) >= 1000
                  ? `${Number(amount) / 1000} L`
                  : `${amount} ml`}
              </button>
            ))}
          </div>
        </section>

        <section className="subscription-section">
          <h2>3. Delivery frequency</h2>

          <div className="frequency-options">
            {["Daily", "Alternate days", "Selected weekdays"].map((option) => (
              <button
                type="button"
                key={option}
                className={frequency === option ? "selected" : ""}
                onClick={() => setFrequency(option)}
              >
                {option}
              </button>
            ))}
          </div>

          {frequency === "Selected weekdays" && (
            <div className="weekday-options">
              {weekdays.map((day) => (
                <button
                  type="button"
                  key={day}
                  className={selectedDays.includes(day) ? "selected" : ""}
                  onClick={() => toggleDay(day)}
                >
                  {day}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="subscription-section">
          <h2>4. Start date</h2>
          <label htmlFor="start-date">Choose delivery start date</label>
          <div className="date-input">
            <CalendarDays size={19} />
            <input
              id="start-date"
              type="date"
              value={startDate}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
        </section>

        <section className="subscription-summary">
          <h2>Subscription summary</h2>
          <div>
            <span>Product</span>
            <strong>{product}</strong>
          </div>
          <div>
            <span>Quantity per delivery</span>
            <strong>{quantity} ml</strong>
          </div>
          <div>
            <span>Frequency</span>
            <strong>{frequency}</strong>
          </div>
          <div>
            <span>Estimated daily cost</span>
            <strong>₹{dailyCost.toFixed(2)}</strong>
          </div>
        </section>

        <button className="subscribe-button" type="submit">
          Create Subscription
        </button>

        {message && (
          <p className="subscription-message" role="status">
            <CheckCircle2 size={18} />
            {message}
          </p>
        )}
      </form>
    </main>
  );
}

export default Subscription;
