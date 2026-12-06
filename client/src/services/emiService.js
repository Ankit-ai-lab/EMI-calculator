import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000
});

export const calculateEmi = async (payload) => {
  const { data } = await api.post("/emi/calculate", payload);
  return data.data;
};
