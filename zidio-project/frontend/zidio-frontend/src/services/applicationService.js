
import axios from "axios";

const BASE = "http://localhost:8087/api/applications";

const authHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {}
};

export const applyForJob = (application) =>
  axios.post(BASE, application, { headers: { ...authHeader() } });

export const getApplicationsByStudent = (studentId) =>
  axios.get(`${BASE}/student/${studentId}`, { headers: { ...authHeader() } });

export const getApplicationsByRecruiter = (recruiterId) =>
  axios.get(`${BASE}/recruiter/${recruiterId}`, { headers: { ...authHeader() } });


export const checkIfApplied = async (studentId, jobId) => {
  const res = await axios.get(`${API_URL}/check`, {
    params: { studentId, jobId },
  });
  return res.data; // true or false
};

export const updateApplicationStatus = (id, status) =>
  axios.put(`${BASE}/${id}/status`, null, {
    params: { status },
    headers: { ...authHeader() },
  });