import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/v1",
  headers: { "Content-Type": "application/json" }
});

export const getStates = () => api.get("/sales/states").then(r => r.data.data);

export const getStateDateRange = (state) =>
  api.get(`/sales/states-max-min-date/${encodeURIComponent(state)}`)
     .then(res => res.data.data); 

export const getDashboard = (state, from, to) =>
  api.post("/sales/getDashboardData", { params: { state, from, to } }).then(r => r.data.data);

export default api;
