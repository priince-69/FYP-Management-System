import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  timeout: 60000,
  
});

// import axios from "axios";

// export const axiosInstance = axios.create({
//   baseURL:
//     import.meta.env.VITE_API_URL ||
//     "http://localhost:4000/api/v1",
//   withCredentials: true,
// });
