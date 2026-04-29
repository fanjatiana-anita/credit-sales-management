const ProduitForm = ({newProduit,setNewProduit,categories,onSubmit}) => { 

               
                        
    return (
        <form onSubmit={onSubmit}>
            <input type="text" placeholder='Nom' value={newProduit.nom} onChange={(e) => {setNewProduit({...newProduit,nom:e.target.value})}} />
            <select value={newProduit.idCategorie} onChange={(e) => {setNewProduit({...newProduit,idCategorie:e.target.value})}}>
                <option value="">Choisir une categorie</option>
                {
                    Array.isArray(categories) && categories.map(c => (
                        <option key={c.id} value={c.id}>{c.nom}</option>
                    ))
                }
            </select>
            <input type="text" placeholder='Description' value={newProduit.description} onChange={(e) => {setNewProduit({...newProduit,description:e.target.value})}} />
            <button type='submit'>Create</button>
        </form>
    )
}
export default ProduitForm;