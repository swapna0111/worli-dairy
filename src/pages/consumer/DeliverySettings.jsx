import { useState } from "react";
import { CalendarDays, PauseCircle, PlayCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./DeliverySettings.css";

function DeliverySettings() {
  const navigate = useNavigate();

  const [skipDate, setSkipDate] = useState("");
  const [pauseStart, setPauseStart] = useState("");
  const [pauseEnd, setPauseEnd] = useState("");
  const [message, setMessage] = useState("");

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleSkipDelivery = () => {
    if (!skipDate || skipDate <= todayString) {
      setMessage("Please select a future date.");
      return;
    }

    setMessage(`Skip request saved for ${skipDate}. (Demo only)`);
    setSkipDate("");
  };

  const handlePauseDelivery = () => {
    if (!pauseStart || !pauseEnd) {
      setMessage("Please select both dates.");
      return;
    }

    if (pauseStart <= todayString || pauseEnd < pauseStart) {
      setMessage("Please select valid future dates.");
      return;
    }

    setMessage(`Pause requested from ${pauseStart} to ${pauseEnd}. (Demo only)`);
    setPauseStart("");
    setPauseEnd("");
  };

  return (
    <div className="delivery-settings-page">
      <header className="settings-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>Delivery Settings</h1>
          <p>Manage your milk deliveries</p>
        </div>
      </header>

      <div className="settings-info">
        <CalendarDays size={22} />
        <div>
          <h3>Delivery cutoff time</h3>
          <p>Make changes before <strong>8:00 PM IST</strong> for the next eligible delivery day.</p>
        </div>
      </div>

      <section className="settings-card">
        <div className="settings-card-heading">
          <CalendarDays size={22} />
          <div>
            <h2>Skip a Delivery</h2>
            <p>Skip milk delivery on a particular date.</p>
          </div>
        </div>

        <label htmlFor="skip-date">Select delivery date</label>
        <input
          id="skip-date"
          type="date"
          min={todayString}
          value={skipDate}
          onChange={(e) => setSkipDate(e.target.value)}
        />

        <button className="primary-settings-button" onClick={handleSkipDelivery}>
          Skip Delivery
        </button>
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <PauseCircle size={22} />
          <div>
            <h2>Pause Deliveries</h2>
            <p>Temporarily stop deliveries for a date range.</p>
          </div>
        </div>

        <label htmlFor="pause-start">Start date</label>
        <input
          id="pause-start"
          type="date"
          min={todayString}
          value={pauseStart}
          onChange={(e) => setPauseStart(e.target.value)}
        />

        <label htmlFor="pause-end">End date</label>
        <input
          id="pause-end"
          type="date"
          min={pauseStart || todayString}
          value={pauseEnd}
          onChange={(e) => setPauseEnd(e.target.value)}
        />

        <button className="pause-settings-button" onClick={handlePauseDelivery}>
          <PauseCircle size={18} />
          Pause Deliveries
        </button>
      </section>

      <section className="resume-card">
        <PlayCircle size={22} />
        <div>
          <h3>Resume Deliveries</h3>
          <p>Your regular delivery schedule can resume after the pause period.</p>
        </div>
      </section>

      {message && <div className="settings-message">{message}</div>}
    </div>
  );
}

export default DeliverySettings;