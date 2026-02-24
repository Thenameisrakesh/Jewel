import axios from 'axios';

const api = axios.create({
    // In production (Netlify), we use relative /api which is proxied via netlify.toml
    // In development, we use http://localhost:5000/api
    baseURL: import.meta.env.PROD ? '/api' : 'http://localhost:5000/api'
});

export default api;
