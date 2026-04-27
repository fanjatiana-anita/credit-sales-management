const LignePack = ({ line }) => {

    if (!line || line.length === 0) {
        return <div>Aucune ligne</div>;
    }

    return (
        <ul>
            {
                line.map((l, index) => (
                    <li key={index}>
                        Produit : {l.nomProduit} | Quantité : {l.quantite}
                    </li>
                ))
            }
        </ul>
    );
}
export default LignePack;