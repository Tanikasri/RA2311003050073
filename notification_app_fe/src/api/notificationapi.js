import { Log } from "../../../logging_middleware/log";

export async function getNotifications(page = 1, type = "") {
  const token = localStorage.getItem("token");

  let url = `http://20.207.122.201/evaluation-service/notifications?page=${page}&limit=10`;

  if (type && type !== "All") {
    url += `&notification_type=${type}`;
  }

  Log("frontend", "info", "api", "Fetching notifications");

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    return data.notifications || [];

  } catch (err) {
    Log("frontend", "error", "api", "Fetch failed");
    return [];
  }
}