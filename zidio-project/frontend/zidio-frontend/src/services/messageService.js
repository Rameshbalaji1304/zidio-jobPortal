
import axios from "axios";

const BASE_URL = "http://localhost:8086/api/messages";

export const sendMessage = async (messageData) => {
  return await axios.post(BASE_URL, messageData);
};

export const getChat = async (senderId, receiverId) => {
  return await axios.get(`${BASE_URL}/${senderId}/${receiverId}`);
};