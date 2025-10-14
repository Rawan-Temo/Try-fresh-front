import axios from "axios";
import AuthHelper from "./authHelper";

const baseURL = `https://try-fresh-backend.vercel.app/api/`;
export const imageUrl = `https://try-fresh-backend.vercel.app/`;
const authHelper = new AuthHelper();

const axiosInstance = axios.create({
  baseURL,
  headers: { Authorization: `Bearer ${authHelper.getToken()}` },
});

export default axiosInstance;
