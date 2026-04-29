import { useState,useEffect } from "react";
import api from '../api'
import MessageCard from "../components/messages/MessageCard";
import { clientService } from "../services/clientService";
import ClientForm from "../components/form/ClientForm";
import ClientTable from "../components/list/ClientTable";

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
                <ClientForm newClient={newClient} setNewClient={setNewClient} onSubmit={handleCreate}/>
            </div>
            <div>
                <h2>Liste des Clients</h2>
                <ClientTable clients={clients}/>
            </div>
            
            {error && <MessageCard mess={error} />}
        </div>
    );
}

export default ClientPage;