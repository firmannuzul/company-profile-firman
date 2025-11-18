import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://concisemist-us.backendless.app"
});