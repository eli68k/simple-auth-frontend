// הגדרת axios עבור תקשורת מול השרת
// דואג ל־baseURL ולצרוף הטוקן במידת הצורך
import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "/api";
export const api = axios.create({ baseURL });

// הוספת טוקן לבקשות יוצאות אם המשתמש מחובר
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// טיפול בסיסי בשגיאות מהשרת
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const msg = err?.response?.data?.message || err.message;
    console.warn("שגיאת API:", msg);
    return Promise.reject(new Error(msg));
  }
);
