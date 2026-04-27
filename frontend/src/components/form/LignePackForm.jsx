import { useState,useEffect } from "react";
import { produitService } from "../../services/produitService";

const LignePackForm= ({number,newPack,setNewPack}) => {

    const[produits,setProduits] = useState([]);
    const[error,setError] = useState(null);

    useEffect(() => {
        getAllProduct();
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
    const handleChange = (index,field,value) => {
        const updated = {...newPack};
        const updatedLine = [...updated.lignePacksDto];
        
        updatedLine[index] = {
            ...updatedLine[index],
            [field] : value
        };
        updated.lignePacksDto = updatedLine;
        setNewPack(updated);

    }
    return (
        <div>
            {
                Array.from({length:number}).map((_,index) => (
                    <p key={index}>
                        <select value={newPack.lignePacksDto[index]?.idProduit || ""} onChange={(e)=>{handleChange(index,"idProduit",e.target.value)}}>
                            <option value="">Produits</option>
                            {
                                produits.map((p)=> (
                                    <option value={p.id} key={p.id}>{p.nom}</option>
                                ))
                            }
                        </select>
                        <input type="number" placeholder="Quantite" value={newPack.lignePacksDto[index]?.quantite || ""} onChange={(e)=>{handleChange(index,"quantite",e.target.value)}}/>
                    </p>
                ))
            }
        </div>
    );

}

export default LignePackForm;