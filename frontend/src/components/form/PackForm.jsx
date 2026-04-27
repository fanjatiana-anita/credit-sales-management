import { useState } from "react";
import LignePackForm from "./LignePackForm";

const PackForm = ({ newPack,setNewPack,onSubmit }) => {
    const [number,setNumber] = useState(5);
    return (
        <div>
            <h2>Creation des packs</h2>
            <form onSubmit={onSubmit}>
                <input type="text" placeholder="Nom" value={newPack.nom} onChange={(e)=>setNewPack({...newPack,nom:e.target.value})} />
                <input type="text" placeholder="Description" value={newPack.description} onChange={(e)=>setNewPack({...newPack,description:e.target.value})} />
                <label > Nombre de ligne de pack</label>
                <input type="number" placeholder="Nombre de Ligne de pack" value={number} onChange={(e)=>setNumber(e.target.value)}/>
                <LignePackForm number={number} newPack={newPack} setNewPack={setNewPack}/>

                <button type="submit">Creer</button>
            </form>
        </div>
    )
}
export default PackForm;