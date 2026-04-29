function MessageCard ({mess}) {
    if(!mess) return <div><strong>Message d'erreur vide </strong></div>
    return (
        <div className="message_card"> 
            {/* {
                mess && Object.entries(mess).map(([field,mes]) => (
                    <p>
                        {field} : {mes} ,
                    </p>
                ))
            } */}
            {typeof mess === "string" ? mess : JSON.stringify(mess)}
            <strong>Veuillez corriger les erreurs du formulaire</strong>

            {/* <ul>
                {Object.entries(mess).map(([field, msg]) => (
                    <li key={field}>
                        {field} : {msg}
                    </li>
                ))}
            </ul> */}
        </div>

    );
}
export default MessageCard;