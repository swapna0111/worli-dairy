import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import "./DeliveryCalendar.css";

function DeliveryCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 11, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Sample delivery statuses for demonstration
  const deliveryStatus = {
    2: "delivered",
    3: "delivered",
    4: "delivered",
    5: "skipped",
    6: "delivered",
    8: "delivered",
    9: "delivered",
    10: "upcoming",
    11: "upcoming",
    12: "upcoming",
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="delivery-calendar-page">
      <header className="calendar-header">
        <div>
          <h1>Delivery Calendar</h1>
          <p>Track your milk deliveries</p>
        </div>
        <CalendarDays size={27} />
      </header>

      <section className="calendar-card">
        <div className="calendar-month">
          <button onClick={previousMonth} aria-label="Previous month">
            <ChevronLeft />
          </button>

          <h2>{monthName}</h2>

          <button onClick={nextMonth} aria-label="Next month">
            <ChevronRight />
          </button>
        </div>

        <div className="calendar-grid">
          {days.map((day) => (
            <div className="calendar-day-name" key={day}>
              {day}
            </div>
          ))}

          {Array.from({ length: firstDay }).map((_, index) => (
            <div className="calendar-empty" key={`empty-${index}`} />
          ))}

          {Array.from({ length: totalDays }).map((_, index) => {
            const day = index + 1;
            const status = deliveryStatus[day] || "upcoming";

            return (
              <div className="calendar-date" key={day}>
                <span className={`date-number ${status}`}>{day}</span>
                <small>
                  {status === "delivered"
                    ? "Done"
                    : status === "skipped"
                    ? "Skipped"
                    : ""}
                </small>
              </div>
            );
          })}
        </div>

        <div className="calendar-legend">
          <span><i className="legend-dot delivered-dot" /> Delivered</span>
          <span><i className="legend-dot skipped-dot" /> Skipped</span>
          <span><i className="legend-dot upcoming-dot" /> Upcoming</span>
        </div>
      </section>

      <section className="calendar-history">
        <h2>Recent Delivery History</h2>

        <div className="history-item">
          <div>
            <h3>Milk Delivery</h3>
            <p>December 06, 2026 · 1.5 L</p>
          </div>
          <span className="history-delivered">Delivered</span>
        </div>

        <div className="history-item">
          <div>
            <h3>Milk Delivery</h3>
            <p>December 05, 2026 · 1.5 L</p>
          </div>
          <span className="history-delivered">Delivered</span>
        </div>

        <div className="history-item">
          <div>
            <h3>Milk Delivery</h3>
            <p>December 04, 2026</p>
          </div>
          <span className="history-skipped">Skipped</span>
        </div>
      </section>
    </div>
  );
}

export default DeliveryCalendar;