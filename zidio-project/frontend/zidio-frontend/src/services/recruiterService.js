import axios from "axios";
const API = "http://localhost:8083/api/recruiters";

export const getRecruiters = () => axios.get(API);
export const getRecruiter = (id) => axios.get(`${API}/${id}`);
export const createRecruiter = (data) => axios.post(API, data);
export const updateRecruiter = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteRecruiter = (id) => axios.delete(`${API}/${id}`);