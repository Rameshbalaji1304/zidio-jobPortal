import React, { useState } from "react";
import { sendNotification } from "../../services/notificationService";
import { toast } from "react-toastify";

const SendNotification = () => {
  const [form, setForm] = useState({
    userId: "",
    title: "",
    message: "",
    email: "",
    channel: "BOTH",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendNotification({
        userId: Number(form.userId),
        title: form.title,
        message: form.message,
        email: form.email || null,
        channel: form.channel
      });
      toast.success("Notification sent!");
      setForm({ userId: "", title: "", message: "", email: "", channel: "BOTH" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to send notification");
    }
  };

  return (
    <div className="p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Send Test Notification</h2>

        <input
          placeholder="Recipient userId (number)"
          value={form.userId}
          onChange={(e) => setForm({ ...form, userId: e.target.value })}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border p-2 w-full mb-2 rounded"
        />
        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          placeholder="Email (optional, used for sending email)"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2 w-full mb-2 rounded"
        />

        <select
          value={form.channel}
          onChange={(e) => setForm({ ...form, channel: e.target.value })}
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="BOTH">Both</option>
          <option value="IN_APP">In-App Only</option>
          <option value="EMAIL">Email Only</option>
        </select>

        <button className="bg-blue-600 text-white py-2 px-4 rounded">Send</button>
      </form>
    </div>
  );
};

export default SendNotification;