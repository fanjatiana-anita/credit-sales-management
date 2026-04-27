import { useState,useEffect } from "react";
import { packService } from "../services/packService";
import LignePackList  from "../components/list/LignePack";
import MessageCard from '../components/messages/MessageCard';
import PackForm from "../components/form/PackForm";
import PackTable from "../components/list/PackTable";


const PackPage = () => {

    const[packs,setPacks] = useState([]);
    const packModel = {nom:'',description:'',lignePacksDto:[{idProduit:'',quantite:''}]};
    const [newPack,setNewPack] = useState(packModel);
    const [error,setError] = useState(null);
    const [number,setNumber] = useState(5);
    const[clickedPack,setClickedPack] = useState(null);

    useEffect(() => {
        fetchPack();
    },[]);

    const fetchPack = () => {
        packService.getAll()
                    .then(response => {setPacks(response.data)})
                    .catch(error => console.error(`Error : ${error}`)
        );
    };

    const handleCreate = async(e) => {
        e.preventDefault();
        try {
            const request = await packService.create(newPack)
            setNewPack(packModel);
            setError(null);
            fetchPack();
        }
        catch (err) {
            console.log(err.response.data);
            setError(err.response.data);
        }
    };

    const getClickedPack = async(id) => {
        try {
            const reponse = await packService.getById(id);
            // console.log('Fonction getClickedPack appele avec de tel response',reponse);
            setClickedPack(reponse);
            setError(null);
        }
        catch (err) {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    return (
        <div>
            <h2>Creation des packs</h2>
                    <PackForm 
                        newPack={newPack}
                        setNewPack={setNewPack}
                        onSubmit={handleCreate}
                    />
            <h2>Liste des packs existants</h2>
                <PackTable
                    packs={packs}
                    onDetails={getClickedPack}
                    clickedPack={clickedPack}
                />
            {error && <MessageCard mess={error}/>}
        </div>
    );


}
export default PackPage;