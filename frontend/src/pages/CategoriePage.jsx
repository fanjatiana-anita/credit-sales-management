import {useState,useEffect} from 'react';
import MessageCard from '../components/messages/MessageCard';
import { categorieService } from '../services/categorieService';
import CategorieForm from '../components/form/CategorieForm';
import CategorieTable from '../components/list/CategorieTable';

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
                <CategorieForm newCategorie={newCategorie} setNewCategorie={setNewCategorie} onSubmit={handleCreate}/>
            </div>
            <div>
                <h2>Liste de categories</h2>
                <CategorieTable categories={categories}/>
            </div>
            {error && <MessageCard mess={error}/>}
        </div>
    );
}
export default CategoriePage;