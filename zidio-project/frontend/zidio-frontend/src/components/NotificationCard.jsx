import React from "react";

const NotificationCard = ({ notification }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 mb-3 border border-gray-200 hover:shadow-lg transition">
      <h3 className="font-semibold text-gray-800 text-lg">{notification.title}</h3>
      <p className="text-gray-600 mt-1">{notification.message}</p>
      <div className="flex justify-between text-sm text-gray-400 mt-2">
        <span>{notification.recipientEmail}</span>
        <span>{new Date(notification.timestamp).toLocaleString()}</span>
      </div>
    </div>
  );
};

export default NotificationCard;