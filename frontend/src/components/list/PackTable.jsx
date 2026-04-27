const PackTable = ({ packs,onDetails,clickedPack }) => {
    return (
        <table border={1}>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
                {packs.map((p,index)=>(
                    <tr key={index}>
                        <td>{p.nom}</td>
                        <td>{p.description}</td>
                        <td><button onClick={()=>onDetails(p.id)}>Details</button></td>
                        <td>{clickedPack?.id === p.id && (<LignePackList line = {clickedPack.lignePacksDto}/>)}</td>
                    </tr>
                ))}
            </tbody>
        </table>    
        
    )
}
export default PackTable;