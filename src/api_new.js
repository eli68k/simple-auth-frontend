// front/src/api.js
// הגדרת axios עם בסיס אחיד לקריאות לשרת (פיתוח ופרודקשן)
import axios from "axios";

// נבדוק אם יש כתובת API מהסביבה (VITE_API_URL), אחרת נשתמש בנתיב המקומי /api
const baseURL = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({ baseURL });

// אופציונלי: לוגים של שגיאות
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const msg = err?.response?.data?.message || err.message;
    console.warn("API error:", msg);
    return Promise.reject(new Error(msg));
  }
);
