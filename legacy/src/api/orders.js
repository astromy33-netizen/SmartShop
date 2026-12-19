import http from "./http";

const base = import.meta.env.VITE_API_URL || "";
const ordersPath = base.endsWith("/orders") ? "" : "/orders";

export const createOrder = async (payload) => {
  const { data } = await http.post(`${ordersPath}`, payload);
  return data;
};

export const getOrderById = async (id) => {
  const { data } = await http.get(`${ordersPath}/${id}`);
  return data;
};

export const updateOrder = async (id, payload) => {
  const { data } = await http.put(`${ordersPath}/${id}`, payload);
  return data;
};
