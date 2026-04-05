import axiosInstance from "../assets/config/axios.config";

class AuthService {
    async login(credentials) {
        const response = await axiosInstance.post('/auth/login', credentials);
        return response.data;
    }
}

export default new AuthService();