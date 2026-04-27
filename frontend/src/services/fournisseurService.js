import api from '../api';

export const fournisseurService = {
    getAll: async () => {
        const response = await api.get('/fournisseurs')
        return response.data;
    },
    getById:async (id) => {
        const response =await api.get(`/fournisseurs/${id}`);
        return response.data;
    },
    create:async (data) => {
        const response = await api.post(`/fournisseurs`,data);
        return response.data;
    }
}