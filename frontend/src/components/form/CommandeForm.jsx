import { useState,useEffect } from "react";
import { clientService } from "../../services/clientService";
import DetailCommandeForm from "./DetailCommandeForm";

const CommandeForme = ({newCommande,setNewCommande,onSubmit}) => {
const [clients,setClients] = useState([]);
const [number,setNumber] = useState(5);
const [error,setError] = useState(null);


    useEffect(()=>{
        fetchClients();
    },[]);

    const fetchClients = async () => {
        try {
            const reponse = await clientService.getAll();
            setClients(reponse);
            setError(null);
        }
        catch (err) {
            setError(err.data.reponse);
            console.log(err.data.reponse);
        }
    }
    return (
        <div>
            <form onSubmit={onSubmit}>
                <select value={newCommande.idClient || ""} onChange={(e) => setNewCommande({...newCommande,idClient:e.target.value})}>
                    <option value="">Client</option>
                    {
                        clients.map(c => (
                            <option value={c.id} key={c.id}>{c.nom}</option>
                        ))
                    }
                </select>
                <input type="number" placeholder="Montant Estimee" value={newCommande.montantEstimee} onChange={(e)=>setNewCommande({...newCommande,montantEstimee:e.target.value})} />
                <input type="text" placeholder="Commentaire" value={newCommande.commentaire} onChange={(e)=>setNewCommande({...newCommande,commentaire:e.target.value})} />
                <input type="date" placeholder="Date" value={newCommande.date || new Date().toISOString().split('T')[0]} onChange={(e)=>setNewCommande({...newCommande,date:e.target.value})} />
                <label > Nombre de ligne de pack</label>
                <input type="number" placeholder="Nombre de Ligne" value={number} onChange={(e)=>setNumber(e.target.value)}/>
                <DetailCommandeForm number={number} newCommande={newCommande} setNewCommande={setNewCommande}/>

                <button type="submit">Creer</button>
            </form>
            {error && <MessageCard mess={error}/>}
        </div>
    )
}
export default CommandeForme;