
import { useState } from "react";
import { Truck, Bell, Phone, DoorOpen } from "lucide-react";
import "./DeliveryInstructions.css";

function DeliveryInstructions() {
  const [instruction, setInstruction] = useState("door");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setMessage("Delivery instructions saved successfully!");
  };

  return (
    <div className="instructions-page">
      <div className="instructions-header">
        <Truck size={28} />
        <div>
          <h2>Delivery Instructions</h2>
          <p>Tell us how you want your milk delivered.</p>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <h3>Preferred Delivery Method</h3>

        <label className="instruction-option">
          <input
            type="radio"
            name="instruction"
            value="door"
            checked={instruction === "door"}
            onChange={(e) => setInstruction(e.target.value)}
          />
          <DoorOpen />
          <span>Leave at my door</span>
        </label>

        <label className="instruction-option">
          <input
            type="radio"
            name="instruction"
            value="bell"
            checked={instruction === "bell"}
            onChange={(e) => setInstruction(e.target.value)}
          />
          <Bell />
          <span>Ring the doorbell</span>
        </label>

        <label className="instruction-option">
          <input
            type="radio"
            name="instruction"
            value="call"
            checked={instruction === "call"}
            onChange={(e) => setInstruction(e.target.value)}
          />
          <Phone />
          <span>Call me before delivery</span>
        </label>

        <h3>Additional Instructions</h3>

        <textarea
          placeholder="Example: Please leave the milk near the main gate..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows="4"
        />

        <button type="submit">Save Instructions</button>

        {message && <p className="success-message">{message}</p>}
      </form>
    </div>
  );
}

export default DeliveryInstructions;
