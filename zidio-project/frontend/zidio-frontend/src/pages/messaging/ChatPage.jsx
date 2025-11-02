
import React, { useEffect, useState } from "react";
import { sendMessage, getChat } from "../../services/messageService";
import { toast } from "react-toastify";

const ChatPage = () => {
 
  const [senderId, setSenderId] = useState(1);
  const [receiverId, setReceiverId] = useState(2);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

 
  const loadChat = async () => {
    try {
      const res = await getChat(senderId, receiverId);
      setMessages(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load chat");
    }
  };


  useEffect(() => {
    loadChat();
  }, [senderId, receiverId]);

  
  const handleSend = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      toast.error("Message cannot be empty");
      return;
    }

    try {
      setLoading(true);
      await sendMessage({ senderId, receiverId, content });
      setContent("");
      toast.success("Message sent");
      await loadChat(); // Refresh chat
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-4">Messaging</h1>

      <div className="flex gap-4 mb-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium">Sender ID</label>
          <input
            type="number"
            value={senderId}
            onChange={(e) => setSenderId(Number(e.target.value))}
            className="border p-2 rounded w-32"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Receiver ID</label>
          <input
            type="number"
            value={receiverId}
            onChange={(e) => setReceiverId(Number(e.target.value))}
            className="border p-2 rounded w-32"
          />
        </div>

        <button
          onClick={loadChat}
          className="bg-blue-600 text-white px-4 py-2 rounded self-end"
        >
          Load Chat
        </button>
      </div>

      {/* Chat box */}
      <div className="border h-96 overflow-y-auto p-4 rounded mb-4 bg-gray-50">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No messages yet</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.senderId === senderId ? "justify-end" : "justify-start"
              } mb-2`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${
                  msg.senderId === senderId
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-900"
                }`}
              >
                {msg.content}
                <div className="text-[10px] text-gray-400 mt-1 text-right">
                  {new Date(msg.sentAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message input */}
      <form onSubmit={handleSend} className="flex gap-3">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type a message..."
          className="flex-grow border rounded p-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default ChatPage;