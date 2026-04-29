const ProduitTable = ({produits}) => {
    return (
        <table border = {1}>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Categorie</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
                {
                    Array.isArray(produits) && produits.map(c => (
                        <tr key={c.id}>
                            <td>{c.nom}</td>
                            <td>{c.categorie.nom}</td>
                            <td>{c.description}</td>
                            <td><button onClick={()=> {console.log(`Modification de produit : ${c.id}`)}}>Modifier</button></td>
                        </tr>

                    ))
                }
                
            </tbody>

        </table>
    )
}
export default ProduitTable;