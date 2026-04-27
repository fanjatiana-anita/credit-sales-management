import { useEffect,useState } from "react";
import MessageCard from "../components/messages/MessageCard";
import { fournisseurService } from "../services/fournisseurService";

function FournisseurPage() {
    const[fournisseurs,setFournisseurs] = useState([]);
    const[newFournisseur,setNewFournisseur] = useState({nom:'',emplacement:'',telephone:''});
    const[error,setError] = useState(null);

    useEffect(()=> {
        fetchFournisseurs();
    }, []);


    const fetchFournisseurs = async() => {
        try {
            const reponses = await fournisseurService.getAll();

            setFournisseurs(reponses);
            setError(null);
        }
        catch (err) {
            console.log(err.response?.data);
            setError(err.response?.data);
        }
    }

    const handleCreate = async(e) => {
        e.preventDefault();
        try {
            const request = await fournisseurService.create(newFournisseur);
            setNewFournisseur({nom:'',emplacement:'',telephone:''});
            setError(null);
            fetchFournisseurs();

        }
        catch (err) {
            console.log(err.response?.data);
            setError(err.response?.data);
        }
    }

    return (
        <div>
            <div>
                <h2>Formulaire de creation de fournisseur</h2>
                <form onSubmit={handleCreate}>
                    <input placeholder="Nom" value={newFournisseur.nom} onChange={(e)=>{setNewFournisseur({...newFournisseur,nom:e.target.value})}} />
                    <input placeholder="Emplacement" value={newFournisseur.emplacement} onChange={(e) => {setNewFournisseur({...newFournisseur,emplacement:e.target.value})}}/>
                    <input placeholder="Contact" value={newFournisseur.telephone} onChange={(e) => {setNewFournisseur({...newFournisseur,telephone:e.target.value})}}/>
                    <button type="submit">Ajouter</button>
                </form>
            </div>
            <h2>Liste des fournisseurs</h2>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Emplacement</th>
                        <th>Telephone</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        fournisseurs.map((f) => (
                            <tr key={f.id}>
                                <td>{f.nom}</td>
                                <td>{f.emplacement}</td>
                                <td>{f.telephone}</td>
                                <td><button onClick={()=>console.log(`Modificaiton des infos du fournisseur ${f.id}`)}>Modifier</button></td>
                            </tr>
                        ) )
                    }
                </tbody>
            </table>
            {error && <MessageCard mess={error}/>}
        </div>
    );

}
export default FournisseurPage;