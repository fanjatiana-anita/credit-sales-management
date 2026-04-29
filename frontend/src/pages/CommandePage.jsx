import { useState,useEffect } from "react";
import { commandeService } from "../services/CommandeService";
import CommandeForm from "../components/form/CommandeForm";
import MessageCard from "../components/messages/MessageCard";

const CommandePage = () => {
    const[commandes,setCommandes] = useState([]);
    const today = new Date().toISOString();
    const commandeModel = {
        idClient:'',idStatus:'',montantEstime:'',commentaire:'',date:today,
        detailCommandes: [{
            type: 'produit' | 'pack',
            idProduit:'',
            idPack:'',
            budgetUnitaireClient:'',
            prixUnitairePrevu:'',
            quantite:'',
            description:''
        }]
    };
    const [newCommande,setNewCommande] = useState(commandeModel);
    const [error,setError] = useState(null);



    useEffect(()=>{
        fetchCommande();
    },[]);

    const fetchCommande = () => {
        commandeService.getAll()
                        .then(response => {setCommandes(response.data)})
                        .catch(error => {setError(error) ;console.error(`Error`)});
    }

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const data = await commandeService.create(newCommande);
            setError(null);
            setNewCommande(commandeModel);
        }
        catch (err) {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    const handleClickedCommande = async (id) => {
        try {
            const commande = await getById(id);
            setClicked(commande);
            setError(null);

        }
        catch (err) {
            setError(err.response.data);
            console.log(err.response.data);
        }
    }

    return (
        <>
            <div>
                <h2>Formulaire d'ajout de commande</h2>
                <CommandeForm newCommande={newCommande} setNewCommande={setNewCommande} onSubmit={handleCreate}/>
                
            </div>
            {error && <MessageCard mess={error}/>}
        </>
    );
}
export default CommandePage;