// import axios from "axios";
// import config from "./config";

// // Create Axios Instances
// const axiosInstance = axios.create({
//   baseURL: config.apiBaseUrl,
//   headers: { "Content-Type": "application/json" },
// });

// axiosInstance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// const axiosInstanceForImage = axios.create({
//   baseURL: config.apiBaseUrl,
//   headers: { "Content-Type": "multipart/form-data" },
// });

// axiosInstanceForImage.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Universal Service
// const apiService = async ({ method, url, data, params, file }) => {
//   try {
//     const instance = file === true ? axiosInstanceForImage : axiosInstance;
//     const response = await instance({ method, url, data, params });
//     return { data: response.data, statusCode: response.status };
//   } catch (error) {
//     console.log("API Error:", error);
//     throw error.response?.data || error;
//   }
// };

// export default apiService;
import axios from "axios";
import config from "./config";

// Create Axios Instances
const axiosInstance = axios.create({
  baseURL: config.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const axiosInstanceForImage = axios.create({
  baseURL: config.apiBaseUrl,
  headers: { "Content-Type": "multipart/form-data" },
});

axiosInstanceForImage.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Universal Service
const apiService = async ({ method, url, data, params, file }) => {
  try {
    const instance = file === true ? axiosInstanceForImage : axiosInstance;
    const response = await instance({
      method, // Pass method
      url,    // Pass URL
      data,   // Pass data
      params  // Pass params
    });
    return { data: response.data, statusCode: response.status };
  } catch (error) {
    console.log("API Error:", error);
    throw error.response?.data || error;
  }
};

export default apiService;