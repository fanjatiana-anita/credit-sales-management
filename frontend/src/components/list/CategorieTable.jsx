const CategorieTable = ({categories}) => {
    return (
        <table border = {1}>
            <thead>
                <tr>
                    <th>Nom</th>
                </tr>
            </thead>
            <tbody>
                {
                    
                    categories?.map(c => (
                        <tr key={c.id}>
                            <td>{c.nom}</td>
                            <td><button onClick={()=> {console.log(`Modification de categorie : ${c.id}`)}}>Modifier</button></td>
                        </tr>

                    ))
                }
                
            </tbody>

        </table>

    );
}
export default CategorieTable;