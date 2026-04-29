import { useState,useEffect } from "react";
import { produitService } from "../../services/produitService";
import { packService } from "../../services/packService";

const DetailCommandeForm= ({number,newCommande,setNewCommande}) => {

    const[produits,setProduits] = useState([]);
    const[packs,setPacks] = useState([]);
    const[error,setError] = useState(null);

    useEffect(() => {
        getAllProduct();
        getAllPack();
    },[]);

    const getAllProduct = async () => {
        try {
            const products = await produitService.getAll();
            setProduits(products);
            setError(null);
        }
        catch(err) {
            console.log(`erreur lors de la recuperation des produits${err.response.data}`);
            setError(err.response.data);
        }
    };
    const getAllPack = async () => {
        try {
            packService.getAll()
                        .then(response => {setPacks(response.data)})
                        .catch(error => console.error(`Error ${error}`));
            setError(null);
        }
        catch(err) {
            console.log(`erreur lors de la recuperation des produits${err.response.data}`);
            setError(err.response.data);
        }
    };
    const handleChange = (index,field,value) => {
        const updated = {...newCommande};
        const updatedLine = [...updated.detailCommandes];
        
        updatedLine[index] = {
            ...updatedLine[index],
            [field] : value
        };
        updated.detailCommandes = updatedLine;
        setNewCommande(updated);

    }
    return (
        <div>
            {
                <>
                    {Array.from({length:number}).map((_,index) => (
                       
                        <div key={index}>
                            <p>
                                <select     
                                    value={newCommande.detailCommandes[index]?.type || ""} 
                                    onChange={e => {handleChange(index,"type",e.target.value)}}
                                >
                                    <option value="">Quel Type ?</option>
                                    <option value="produit">Produit</option>
                                    <option value="pack">Pack</option>

                                </select>
                            </p>
                            <p>
                                { newCommande.detailCommandes[index]?.type === 'produit' && (
                                    <select value={newCommande.detailCommandes[index]?.idProduit || ""} onChange={(e)=>{handleChange(index,"idProduit",e.target.value)}}>
                                        <option value="">Produits</option>
                                        {
                                            produits.map((p)=> (
                                                <option value={p.id} key={p.id}>{p.nom}</option>
                                            ))
                                        }
                                    </select>

                                )}
                                { newCommande.detailCommandes[index]?.type === 'pack' && (
                                   
                                    <select value={newCommande.detailCommandes[index]?.idPack || ""} onChange={(e)=>{handleChange(index,"idPack",e.target.value)}}>
                                        <option value="">Packs</option>
                                        {
                                            packs.map((p)=> (
                                                <option value={p.id} key={p.id}>{p.nom}</option>
                                            ))
                                        }
                                    </select> 

                                )}
                                
                                <input type="text" placeholder="Description" value={newCommande.detailCommandes[index]?.description || ""} onChange={(e)=>{handleChange(index,"description",e.target.value)}}/>
                                <input type="number" placeholder="Quantite" value={newCommande.detailCommandes[index]?.quantite || ""} onChange={(e)=>{handleChange(index,"quantite",e.target.value)}}/>
                            </p>

                        </div>
                    ))}
                </>
            }
            {error && <MessageCard mess={error}/>}
        </div>
    );

}

export default DetailCommandeForm;