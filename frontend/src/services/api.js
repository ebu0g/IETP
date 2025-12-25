import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api", // adjust to your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token from localStorage to every request
API.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login"; // force redirect
    }
    return Promise.reject(error);
  }
);
API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");    
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;;
}); 

export default API;