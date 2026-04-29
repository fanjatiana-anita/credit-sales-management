const ClientForm = ({newClient,setNewClient,onSubmit}) => {
    return (
        <form onSubmit={onSubmit}>
            <input placeholder="Nom" value = {newClient.nom} onChange={e => setNewClient({...newClient,nom:e.target.value})} />
            <input placeholder="Prenom" value = {newClient.prenom} onChange={e => setNewClient({...newClient,prenom:e.target.value})} />
            <input placeholder="cin" value = {newClient.cin} onChange={e => setNewClient({...newClient,cin:e.target.value})} />
            <input placeholder="Telephone" value = {newClient.telephone} onChange={e => setNewClient({...newClient,telephone:e.target.value})} />
            <input placeholder="Adresse" value = {newClient.adresse} onChange={e => setNewClient({...newClient,adresse:e.target.value})} />
            <button type="submit">Enregistrer</button>
        </form>
    )
}
export default ClientForm;