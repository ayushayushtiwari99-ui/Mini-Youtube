import api from "../config/axios";

export class AuthService {
    async createAccount(formData) {
        try {
            const response = await api.post("/api/v1/users/register", formData);
            return response.data;
        } catch (error) {
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            const response = await api.post("/api/v1/users/login", { email, password });
            const token = response.data?.data?.accesstoken;
            if (token) {
                localStorage.setItem("accesstoken", token);
            }
            return response.data;
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            if (!localStorage.getItem("accesstoken")) {
                return null;
            }
            const response = await api.post("/api/v1/users/user");
            return response.data?.data || null;
        } catch (error) {
            localStorage.removeItem("accesstoken");
            return null;
        }
    }

    async logout() {
        try {
            await api.post("/api/v1/users/logout");
        } catch (error) {
            console.log("Logout error:", error);
        } finally {
            localStorage.removeItem("accesstoken");
        }
    }

    async updateAccount({ fullname, email }) {
        const response = await api.patch("/api/v1/users/update", { fullname, email });
        return response.data?.data;
    }

    async updateAvatar(formData) {
        const response = await api.patch("/api/v1/users/updateavatar", formData);
        return response.data?.data;
    }

    async updateCover(formData) {
        const response = await api.patch("/api/v1/users/updatecvi", formData);
        return response.data?.data;
    }

}

const authService = new AuthService();

export default authService;
