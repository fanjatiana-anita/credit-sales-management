import { useEffect,useState } from "react";
import MessageCard from "../components/messages/MessageCard";
import { fournisseurService } from "../services/fournisseurService";
import FournisseurForm from "../components/form/FournisseurForm";
import FournisseurTable from "../components/list/FournisseurTable";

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
                <FournisseurForm newFournisseur={newFournisseur} setNewFournisseur={setNewFournisseur} onSubmit={handleCreate}/>
             
            </div>
            <h2>Liste des fournisseurs</h2>
            <FournisseurTable fournisseurs={fournisseurs}/>
            {error && <MessageCard mess={error}/>}
        </div>
    );

}
export default FournisseurPage;