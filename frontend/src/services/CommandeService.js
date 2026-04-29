import api from "../api"
export const commandeService = {
    getAll: () => api.get('/commandes'),

    getById: async (id) => {
        const response = await api.get(`/commandes/${id}`);
        return response.data;
    },
    create: async (data) => {
        const response = await api.post('/commandes',data);
        return response.data
    }

}