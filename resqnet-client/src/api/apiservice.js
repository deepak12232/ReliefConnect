const fallbackBaseUrl = import.meta.env.PROD
  ? "https://resqnet-api.onrender.com"
  : "http://localhost:5000";

const rawBaseUrl = import.meta.env.VITE_API_URL || fallbackBaseUrl;

export const BASE_URL = rawBaseUrl.replace(/\/$/, "");
