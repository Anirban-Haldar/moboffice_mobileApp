import axios from 'axios';

// const API_URL = 'https://your-api-url.com';
// export const API_URL = 'http://192.168.1.111:5000'; // Update with your API base URL
// export const API_URL = 'http://89.116.121.203:5000';
export const API_URL = 'https://api.indisolitsolution.com';
const ApiService = {
    get: async (endpoint: string, params?: any) => {
        try {
            const response = await axios.get(`${API_URL}/${endpoint}`, { params });
            return response.data;
        } catch (error) {
            console.error("API GET error:", error);
            throw error;
        }
    },

    post: async (endpoint: string, data: any) => {
        try {
            const response = await axios.post(`${API_URL}/${endpoint}`, data);
            return response.data;
        } catch (error) {
            console.error("API POST error:", error);
            throw error;
        }
    },

    // Add more methods (PUT, DELETE) as needed
};

export default ApiService;
