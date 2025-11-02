import React, { useEffect, useState } from "react";
import { getNotificationsByUser, markNotificationAsRead, deleteNotification } from "../../services/notificationService";
import { toast } from "react-toastify";

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);
  const [userId, setUserId] = useState(""); 

  const load = async (id) => {
    if (!id) return;
    try {
      const res = await getNotificationsByUser(Number(id));
      setNotifications(res.data);
    } catch (err) {
      toast.error("Failed to load notifications");
      console.error(err);
    }
  };

  useEffect(() => {
    
  }, []);

  const handleRead = async (id) => {
    await markNotificationAsRead(id);
    toast.success("Marked as read");
    load(userId);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this notification?")) return;
    await deleteNotification(id);
    toast.success("Deleted");
    load(userId);
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex gap-2">
        <input
          placeholder="Enter userId"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={() => load(userId)} className="bg-blue-600 text-white px-4 rounded">Load</button>
      </div>

      <div>
        {notifications.length === 0 && <p>No notifications</p>}
        {notifications.map((n) => (
          <div key={n.id} className="border rounded p-4 mb-3 bg-white shadow">
            <div className="flex justify-between">
              <h3 className="font-semibold">{n.title}</h3>
              <div className="text-sm text-gray-500">{new Date(n.createdAt).toLocaleString()}</div>
            </div>
            <p className="mt-2">{n.message}</p>
            <div className="mt-3 flex gap-2">
              {n.status !== "READ" && (
                <button onClick={() => handleRead(n.id)} className="text-sm bg-green-600 text-white px-3 py-1 rounded">Mark Read</button>
              )}
              <button onClick={() => handleDelete(n.id)} className="text-sm bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationList;