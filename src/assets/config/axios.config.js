import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://backendbg.vercel.app/",
    withCredentials: false,
    headers: {
        'Accept': 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        config.headers = config.headers || {};
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
            delete config.headers['content-type'];
        }
        if (token && !config.url?.includes('/auth/login')) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('Axios response error:', error?.response || error.message || error);
        return Promise.reject(error);
    }
);

export default axiosInstance;