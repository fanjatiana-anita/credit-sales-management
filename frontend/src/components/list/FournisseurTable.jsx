const FournisseurTable = ({fournisseurs}) => {
    return (
        <table border={1}>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Emplacement</th>
                    <th>Telephone</th>
                </tr>
            </thead>
            <tbody>
                {
                    fournisseurs.map((f) => (
                        <tr key={f.id}>
                            <td>{f.nom}</td>
                            <td>{f.emplacement}</td>
                            <td>{f.telephone}</td>
                            <td><button onClick={()=>console.log(`Modificaiton des infos du fournisseur ${f.id}`)}>Modifier</button></td>
                        </tr>
                    ) )
                }
            </tbody>
        </table>
    );
}
export default FournisseurTable;