import api from '../api';

export const packService = {
    // getAll: async() => {
    //     try {
    //         const packs = await api.get("/packs");
    //         return packs.data;
    //     }
    //     catch(err) {
    //         console.log(err);
    //     }

    // },
    getAll :()=> api.get("/packs"),
    getById: async(id) => {
        const pack = await api.get(`/packs/${id}`);
        return pack.data;
    },
    create: async (data) => {
        const request = await api.post("/packs",data);
        return request.data;
    }

}