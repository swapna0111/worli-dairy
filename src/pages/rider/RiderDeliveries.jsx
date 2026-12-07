
import { useState } from "react";
import {
  MapPin,
  Phone,
  CheckCircle,
  XCircle,
  Package,
  Camera,
  Clock,
} from "lucide-react";
import "./RiderDeliveries.css";
import { saveOfflineAction } from "../../utils/OfflineQueue"
const failureReasons = [
  "Customer not available",
  "Customer refused delivery",
  "Wrong address",
  "Unable to access location",
  "Other",
];

function RiderDeliveries() {
  const [deliveries, setDeliveries] = useState([
    {
      id: 1,
      customer: "Priya Sharma",
      address: "Worli, Mumbai",
      phone: "9876543210",
      product: "Cow Milk",
      quantity: "2 Packets",
      status: "Pending",
      reason: "",
      proofTime: "",
      proofNote: "",
    },
    {
      id: 2,
      customer: "Rahul Verma",
      address: "Lower Parel, Mumbai",
      phone: "9876543211",
      product: "Buffalo Milk",
      quantity: "1 Packet",
      status: "Pending",
      reason: "",
      proofTime: "",
      proofNote: "",
    },
    {
      id: 3,
      customer: "Anjali Patel",
      address: "Prabhadevi, Mumbai",
      phone: "9876543212",
      product: "Toned Milk",
      quantity: "3 Packets",
      status: "Pending",
      reason: "",
      proofTime: "",
      proofNote: "",
    },
  ]);

  const [activeDelivery, setActiveDelivery] = useState(null);
  const [selectedReason, setSelectedReason] = useState("");
  const [proofNote, setProofNote] = useState("");

  const markDelivered = (id) => {
    setActiveDelivery({ id, type: "delivered" });
    setProofNote("");
  };

  const markNotDelivered = (id) => {
    setActiveDelivery({ id, type: "failed" });
    setSelectedReason("");
  };

  
const submitDelivery = () => {//Important: For now, this saves every delivery action to the local queue, whether online or offline. We haven't connected a backend or real synchronization yet.
  if (!activeDelivery) return;

  if (
    activeDelivery.type === "failed" &&
    !selectedReason
  ) {
    alert("Please select a delivery failure reason.");
    return;
  }

  const status =
    activeDelivery.type === "delivered"
      ? "Delivered"
      : "Not Delivered";

  const proofTime = new Date().toLocaleString();

  const action = {
    stopId: activeDelivery.id,
    status,
    reason:
      activeDelivery.type === "failed"
        ? selectedReason
        : "",
    proofNote:
      activeDelivery.type === "delivered"
        ? proofNote
        : "",
  };

  // Save action locally when offline
  if (!navigator.onLine) {
    saveOfflineAction(action);
    alert("Internet unavailable. Delivery action saved for syncing.");
  } else {
    // Online backend sync will be connected later
    saveOfflineAction(action);
    alert("Delivery action saved in demo queue. Backend sync is not connected yet.");
  }

  setDeliveries((previous) =>
    previous.map((delivery) =>
      delivery.id === activeDelivery.id
        ? {
            ...delivery,
            status,
            reason: action.reason,
            proofTime,
            proofNote: action.proofNote,
          }
        : delivery
    )
  );

  setActiveDelivery(null);
};


  return (
    <div className="rider-deliveries">
      <header className="deliveries-header">
        <h2>My Deliveries</h2>
        <p>Manage your assigned milk deliveries.</p>
      </header>

      <div className="delivery-summary">
        <Package />
        <div>
          <strong>{deliveries.length} Orders</strong>
          <p>Today's assigned deliveries</p>
        </div>
      </div>

      {deliveries.map((delivery) => (
        <div className="delivery-card" key={delivery.id}>
          <div className="delivery-card-top">
            <h3>{delivery.customer}</h3>
            <span className={`delivery-status ${delivery.status.toLowerCase().replace(" ", "-")}`}>
              {delivery.status}
            </span>
          </div>

          <p><MapPin size={16} />{delivery.address}</p>
          <p><Phone size={16} />{delivery.phone}</p>

          <div className="delivery-product">
            <strong>{delivery.product}</strong>
            <span>{delivery.quantity}</span>
          </div>

          {delivery.status === "Pending" && (
            <div className="delivery-actions">
              <button
                className="delivered-button"
                onClick={() => markDelivered(delivery.id)}
              >
                <CheckCircle size={17} />
                Delivered
              </button>

              <button
                className="not-delivered-button"
                onClick={() => markNotDelivered(delivery.id)}
              >
                <XCircle size={17} />
                Not Delivered
              </button>
            </div>
          )}

          {delivery.status !== "Pending" && (
            <div className="delivery-proof">
              <p>
                <Clock size={15} />
                {delivery.proofTime}
              </p>

              {delivery.reason && (
                <p>Reason: {delivery.reason}</p>
              )}

              {delivery.proofNote && (
                <p>Proof note: {delivery.proofNote}</p>
              )}
            </div>
          )}
        </div>
      ))}

      {activeDelivery && (
        <div className="proof-modal">
          <div className="proof-modal-content">
            <h3>
              {activeDelivery.type === "delivered"
                ? "Confirm Delivery"
                : "Why was delivery unsuccessful?"}
            </h3>

            {activeDelivery.type === "failed" ? (
              <div className="reason-options">
                {failureReasons.map((reason) => (
                  <label key={reason}>
                    <input
                      type="radio"
                      name="failureReason"
                      value={reason}
                      checked={selectedReason === reason}
                      onChange={(e) =>
                        setSelectedReason(e.target.value)
                      }
                    />
                    {reason}
                  </label>
                ))}
              </div>
            ) : (
              <>
                <p className="proof-help">
                  Add a delivery note as proof.
                </p>
                <textarea
                  placeholder="Example: Left milk at the main door."
                  value={proofNote}
                  onChange={(e) => setProofNote(e.target.value)}
                />
                <p className="proof-help">
                  <Camera size={16} />
                  Photo and GPS proof will be connected later.
                </p>
              </>
            )}

            <div className="proof-modal-actions">
              <button
                className="cancel-proof"
                onClick={() => setActiveDelivery(null)}
              >
                Cancel
              </button>

              <button
                className="confirm-proof"
                onClick={submitDelivery}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RiderDeliveries;
