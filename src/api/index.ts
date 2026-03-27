import axios from "axios";

export const apiInstance = axios.create({
  baseURL: "https://dummyjson.com",
});

export default apiInstance;