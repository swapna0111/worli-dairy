
import { useEffect, useState } from "react";
import {
  Wifi,
  WifiOff,
  RefreshCw,
  Clock,
  CheckCircle,
} from "lucide-react";
import { getOfflineQueue } from "../../utils/OfflineQueue"
import "./SyncStatus.css";

function SyncStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [queue, setQueue] = useState([]);

  const loadQueue = () => {
    setQueue(getOfflineQueue());
  };

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    loadQueue();

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const pendingCount = queue.filter(
    (item) => item.syncStatus === "pending"
  ).length;

  return (
    <div className="sync-status-page">
      <h2>Offline Sync Status</h2>
      <p className="sync-subtitle">
        Monitor your saved delivery updates.
      </p>

      <div className={`connection-card ${isOnline ? "online" : "offline"}`}>
        {isOnline ? <Wifi size={25} /> : <WifiOff size={25} />}
        <div>
          <h3>{isOnline ? "Internet Connected" : "You are Offline"}</h3>
          <p>
            {isOnline
              ? "Your device is connected to the internet."
              : "Delivery updates are saved locally."}
          </p>
        </div>
      </div>

      <div className="sync-count-card">
        <Clock size={25} />
        <div>
          <h3>{pendingCount}</h3>
          <p>Pending Sync Actions</p>
        </div>
      </div>

      <button className="refresh-queue-button" onClick={loadQueue}>
        <RefreshCw size={17} />
        Refresh Queue
      </button>

      <h3 className="queue-heading">Saved Delivery Actions</h3>

      {queue.length === 0 ? (
        <p className="empty-queue">No saved delivery actions.</p>
      ) : (
        queue.map((item) => (
          <div className="queue-item" key={item.eventId}>
            <div>
              <strong>Delivery #{item.stopId}</strong>
              <p>{item.status}</p>
              <small>{new Date(item.deviceTimestamp).toLocaleString()}</small>
            </div>

            <span className="pending-label">
              <Clock size={13} />
              {item.syncStatus}
            </span>
          </div>
        ))
      )}

      <p className="sync-note">
        <CheckCircle size={15} />
        Actions are saved on this device. Server synchronization is not
        connected yet.
      </p>
    </div>
  );
}

export default SyncStatus;
