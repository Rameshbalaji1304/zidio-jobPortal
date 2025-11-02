import React, { useEffect, useState } from "react";
import { fetchNotifications, sendNotification } from "../api/notificationApi";
import NotificationCard from "../components/NotificationCard";
import { toast } from "react-toastify";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    recipientEmail: ""
  });

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await fetchNotifications();
      setNotifications(data);
    } catch (error) {
      toast.error("Failed to load notifications");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendNotification(formData);
      toast.success("Notification sent successfully!");
      setFormData({ title: "", message: "", recipientEmail: "" });
      loadNotifications();
    } catch (error) {
      toast.error("Failed to send notification");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Notifications</h1>

      {/* Form to send notification */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-md p-5 mb-6 border border-gray-200"
      >
        <h2 className="text-lg font-semibold mb-3 text-gray-700">Send Notification</h2>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Notification Title"
          className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Notification Message"
          className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        ></textarea>

        <input
          type="email"
          name="recipientEmail"
          value={formData.recipientEmail}
          onChange={handleChange}
          placeholder="Recipient Email"
          className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Send
        </button>
      </form>

      {/* Notification list */}
      <div>
        <h2 className="text-lg font-semibold mb-3 text-gray-700">All Notifications</h2>
        {notifications.length === 0 ? (
          <p className="text-gray-500">No notifications found.</p>
        ) : (
          notifications.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;