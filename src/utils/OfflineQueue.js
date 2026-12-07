
const STORAGE_KEY = "worli_dairy_offline_queue";

export function getOfflineQueue() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveOfflineAction(action) {
  const queue = getOfflineQueue();

  const newAction = {
    ...action,
    eventId: crypto.randomUUID(),
    deviceTimestamp: new Date().toISOString(),
    syncStatus: "pending",
  };

  queue.push(newAction);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(queue)
  );

  return newAction;
}

export function removeOfflineAction(eventId) {
  const queue = getOfflineQueue().filter(
    (item) => item.eventId !== eventId
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(queue)
  );
}
