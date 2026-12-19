import axios from "axios";

const createApi = (baseURL) => {
  const api = axios.create({ baseURL });

  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("smartstore_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
  );

  return api;
};

const apiCache = {};

export const apiFor = (resource) => {
  if (!apiCache[resource]) {
    const baseURL = import.meta.env[`VITE_${resource.toUpperCase()}_API_URL`];
    if (!baseURL) {
      throw new Error(`Missing API url for ${resource}`);
    }
    apiCache[resource] = createApi(baseURL);
  }
  return apiCache[resource];
};

export default apiFor("products");
