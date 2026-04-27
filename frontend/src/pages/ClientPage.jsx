import { useState,useEffect } from "react";
import api from '../api'
import MessageCard from "../components/messages/MessageCard";
import { clientService } from "../services/clientService";

const ClientPage = () => {
    const [clients,setClients] = useState([]);
    const [newClient,setNewClient] = useState({nom:'',prenom:'',cin:'',telephone:'',adresse:''});
    const [error,setError] = useState(null);

    useEffect(() => {
        fetchClients();
    },[]);
    
    const fetchClients = async() => {
        try {
            const data = await clientService.getAll();
            setClients(data);
        }
        catch (err) {
            console.log(err);
            setError(err);       
        }
    }
    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const data = await clientService.create(newClient);
            setNewClient({nom:'',prenom:'',cin:'',telephone:'',adresse:''});
            setError(null);
            fetchClients();
        }
        catch (err) {
            console.log(err.response?.data);
            setError(err.response?.data);
        }
    }

    return (
        <div>
            <div>
                <h2>Ajouter un client</h2>
                <form onSubmit={handleCreate}>
                    <input placeholder="Nom" value = {newClient.nom} onChange={e => setNewClient({...newClient,nom:e.target.value})} />
                    <input placeholder="Prenom" value = {newClient.prenom} onChange={e => setNewClient({...newClient,prenom:e.target.value})} />
                    <input placeholder="cin" value = {newClient.cin} onChange={e => setNewClient({...newClient,cin:e.target.value})} />
                    <input placeholder="Telephone" value = {newClient.telephone} onChange={e => setNewClient({...newClient,telephone:e.target.value})} />
                    <input placeholder="Adresse" value = {newClient.adresse} onChange={e => setNewClient({...newClient,adresse:e.target.value})} />
                    <button type="submit">Enregistrer</button>
                </form>
            </div>
            <div>
                <h2>Liste des Clients</h2>
                    <table border={1}>
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Prenom</th>
                                <th>CIN</th>
                                <th>Telephone</th>
                                <th>Adresse</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                clients.map((c) => (
                                    <tr key={c.id}>
                                        <td>{c.nom}</td>
                                        <td>{c.prenom}</td>
                                        <td>{c.cin}</td>
                                        <td>{c.telephone}</td>
                                        <td>{c.adresse}</td>
                                        <td><button onClick={()=> console.log(`Modification du client : ${c.id}`)}>Modifier</button></td>
                                    </tr>
                                ) )
                            }

                        </tbody>
                    </table>
            </div>
            
            {error && <MessageCard mess={error} />}
        </div>
    );
}

export default ClientPage;