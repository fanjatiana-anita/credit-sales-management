import api from '../api';

export const lignePackService = {
    getAll: async() => {
        try {
            const packs = await api.get("/ligne-packs");
            return packs.data;
        }
        catch(err) {
            console.log(err);
        }

    },
    getById: async(id) => {
        const pack = await api.get(`/ligne-packs/${id}`);
        return pack;
    },
    create: async (data) => {
        const request = await api.post("/ligne-packs",data);
        return request;
    }

}