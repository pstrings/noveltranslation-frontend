import axios from 'axios';

// Create an Axios instance with base configuration
const api = axios.create({
    baseURL: 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json'
    }
})

// Test endpoint
export const healthCheck = async () => {
    const response = await api.get('/health');
    return response.data;
}

export default api;