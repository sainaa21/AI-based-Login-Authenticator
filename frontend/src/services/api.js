import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5050",
});

// attach token if present
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;