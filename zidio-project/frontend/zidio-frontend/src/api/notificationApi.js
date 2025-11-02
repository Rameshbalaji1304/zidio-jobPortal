import axios from "axios";

const API_BASE = "http://localhost:8085/api/notifications"; 

// Fetch all notifications
export const fetchNotifications = async () => {
  const response = await axios.get(`${API_BASE}/all`);
  return response.data;
};

// Send a new notification (email + in-app)
export const sendNotification = async (notificationData) => {
  const response = await axios.post(`${API_BASE}/send`, notificationData);
  return response.data;
};