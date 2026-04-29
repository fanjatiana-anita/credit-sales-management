const CategorieForm = ({newCategorie,setNewCategorie,onSubmit}) => {
    return (
        <form onSubmit={onSubmit}>
            <input type="text" placeholder='Nom' value={newCategorie.nom} onChange={(e) => {setNewCategorie({...newCategorie,nom:e.target.value})}} />
            <button type='submit'>Create</button>
        </form>
    );
}
export default CategorieForm;