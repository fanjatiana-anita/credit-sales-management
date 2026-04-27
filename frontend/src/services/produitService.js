import api from '../api';

export const produitService = {
    getAll: async () => {
        const response = await api.get('/produits')
        return response.data;
    },
    getById:async (id) => {
        const response =await api.get(`/produits/${id}`);
        return response.data;
    },
    create:async(data) => {
        const response = await api.post(`/produits`,data);
        return response.data;
    }
}