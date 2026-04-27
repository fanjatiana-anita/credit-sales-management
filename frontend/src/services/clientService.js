import api from '../api';

export const clientService = {
    getAll: async () => {
        const response = await api.get('/clients')
        return response.data;
    },
    getById:async (id) => {
        const response =await api.get(`/clients/${id}`);
        return response.data;
    },
    create:async (data) => {
        const response = await api.post(`/clients`,data);
        return response.data;
    }
}