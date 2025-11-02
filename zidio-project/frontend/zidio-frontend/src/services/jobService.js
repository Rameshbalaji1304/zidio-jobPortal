
import axios from "axios";

const BASE = "http://localhost:8084/api/jobs"; 

const authHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization:` Bearer ${token}` } : {};
};

export const createJob = (jobData) =>
  axios.post(BASE, jobData, { headers: { ...authHeader() } });

export const getJobs = () =>
  axios.get(BASE, { headers: { ...authHeader() } });