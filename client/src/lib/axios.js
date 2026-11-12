import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://fyp-management-system-rvk9.onrender.com/api/v1",
  withCredentials: true,
  
  
});

// import axios from "axios";

// export const axiosInstance = axios.create({
//   baseURL:
//     import.meta.env.VITE_API_URL ||
//     "http://localhost:4000/api/v1",
//   withCredentials: true,
// });
