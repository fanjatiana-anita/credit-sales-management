const ClientTable = ({clients}) => {
    return (
        <table border={1}>
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Prenom</th>
                                <th>CIN</th>
                                <th>Telephone</th>
                                <th>Adresse</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                clients.map((c) => (
                                    <tr key={c.id}>
                                        <td>{c.nom}</td>
                                        <td>{c.prenom}</td>
                                        <td>{c.cin}</td>
                                        <td>{c.telephone}</td>
                                        <td>{c.adresse}</td>
                                        <td><button onClick={()=> console.log(`Modification du client : ${c.id}`)}>Modifier</button></td>
                                    </tr>
                                ) )
                            }

                        </tbody>
                    </table>
    );
}
export default ClientTable;