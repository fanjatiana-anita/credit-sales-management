const FournisseurForm = ({newFournisseur,setNewFournisseur,onSubmit}) => {
    return (
        <form onSubmit={onSubmit}>
            <input placeholder="Nom" value={newFournisseur.nom} onChange={(e)=>{setNewFournisseur({...newFournisseur,nom:e.target.value})}} />
            <input placeholder="Emplacement" value={newFournisseur.emplacement} onChange={(e) => {setNewFournisseur({...newFournisseur,emplacement:e.target.value})}}/>
            <input placeholder="Contact" value={newFournisseur.telephone} onChange={(e) => {setNewFournisseur({...newFournisseur,telephone:e.target.value})}}/>
            <button type="submit">Ajouter</button>
        </form>
    );
}
export default FournisseurForm;