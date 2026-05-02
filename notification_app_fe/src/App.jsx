import { useEffect, useState } from "react";
import { getNotifications } from "./api/notificationApi";
import { Log } from "../../logging_middleware/log";
import './App.css';

function App() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("All");

  useEffect(() => {
    async function load() {
      Log("frontend", "info", "page", "Loading notifications");

      const data = await getNotifications(page, type);
      setNotifications(data);
    }

    load();
  }, [page, type]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications</h1>

      {/* FILTER BUTTONS */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setType("All")}>All</button>
        <button onClick={() => setType("Placement")}>Placement</button>
        <button onClick={() => setType("Result")}>Result</button>
        <button onClick={() => setType("Event")}>Event</button>
      </div>

      {/* LIST */}
      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notifications.map((n) => (
          <div key={n.ID} style={{ borderBottom: "1px solid gray", padding: "10px" }}>
            <b>{n.Type}</b>
            <p>{n.Message}</p>
            <small>{n.Timestamp}</small>
          </div>
        ))
      )}

      {/* PAGINATION */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;