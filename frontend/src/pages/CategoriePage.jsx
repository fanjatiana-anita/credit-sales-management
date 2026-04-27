import {useState,useEffect} from 'react';
import MessageCard from '../components/messages/MessageCard';
import { categorieService } from '../services/categorieService';

const CategoriePage = () => {

    const[categories,setCategories] = useState([]);
    const[newCategorie, setNewCategorie] = useState({nom:''});
    const[error,setError] = useState(null);

    useEffect(() => {
        fetchCategories();
    },[]);

    const fetchCategories = async () => {
        try {
            const response = await categorieService.getAll();
            setCategories(response);
            setError(null);

        }
        catch (err) {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const request = await categorieService.create(newCategorie);
            setNewCategorie({nom:''});
            fetchCategories();
            setError(null);
        }
        catch (err) {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    return (
        <div>
            <div>
                <h2>Creation de categorie</h2>
                <form onSubmit={handleCreate}>
                    <input type="text" placeholder='Nom' value={newCategorie.nom} onChange={(e) => {setNewCategorie({...newCategorie,nom:e.target.value})}} />
                    <button type='submit'>Create</button>
                </form>
            </div>
            <div>
                <h2>Liste de categories</h2>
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
            </div>
            {error && <MessageCard mess={error}/>}
        </div>
    );
}
export default CategoriePage;