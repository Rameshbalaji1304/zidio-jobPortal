import axios from "axios";
const API = "http://localhost:8085/api/notifications";

export const sendNotification = (data) => axios.post(`${API}/send`, data);
export const getNotificationsByUser = (userId) => axios.get(`${API}/user/${userId}`);
export const markNotificationAsRead = (id) => axios.put(`${API}/read/${id}`);
export const deleteNotification = (id) => axios.delete(`${API}/${id}`);