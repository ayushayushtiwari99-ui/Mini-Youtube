import api from "../config/axios";

export class VideoService {
    async getAllVideos(query = "") {
        const url = query
            ? `/api/v1/vedios?query=${encodeURIComponent(query)}`
            : "/api/v1/vedios";
        const response = await api.get(url);
        return response.data?.data?.docs || [];
    }


    async getVideoById(vedioid) {
        const response = await api.get(`/api/v1/vedios/${vedioid}`);
        const data = response.data?.data;
        return Array.isArray(data) ? data[0] : data;
    }

    async uploadVideo(formData) {
        const response = await api.post("/api/v1/vedios", formData);
        return response.data?.data;
    }

    async deleteVideo(vedioid) {
        const response = await api.delete(`/api/v1/vedios/${vedioid}`);
        return response.data;
    }

    async togglePublish(vedioid) {
        const response = await api.patch(`/api/v1/vedios/toggle/publish/${vedioid}`);
        return response.data?.data;
    }

    async toggleLike(vedioid) {
        const response = await api.post(`/api/v1/likes/toggle/v/${vedioid}`);
        return response.data?.data;
    }

    async getComments(vedioid) {
        const response = await api.get(`/api/v1/comments/${vedioid}`);
        return response.data?.data?.docs || [];
    }

    async addComment(vedioid, content) {
        const response = await api.post(`/api/v1/comments/${vedioid}`, { content });
        return response.data?.data;
    }

    async deleteComment(commentid) {
        const response = await api.delete(`/api/v1/comments/c/${commentid}`);
        return response.data;
    }

    async toggleSubscribe(channelid) {
        const response = await api.post(`/api/v1/subscriptions/c/${channelid}`);
        return response.data?.data;
    }

    async getChannelStats() {
        const response = await api.get("/api/v1/dashboard/stats");
        return response.data?.data;
    }

    async getChannelVideos() {
        const response = await api.get("/api/v1/dashboard/vedios");
        return response.data?.data || [];
    }

    async getWatchHistory() {
        const response = await api.get("/api/v1/users/history");
        return response.data?.data || [];
    }

    async updateVideo(vedioid, formData) {
        const response = await api.patch(`/api/v1/vedios/${vedioid}`, formData);
        return response.data?.data;
    }


}

const videoService = new VideoService();

export default videoService;
