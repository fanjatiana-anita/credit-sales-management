import {useState,useEffect} from 'react';
import MessageCard from '../components/messages/MessageCard';
import { produitService } from '../services/produitService';
import ProduitTable from '../components/list/ProduitTable';
import ProduitForm from '../components/form/ProduitForm';
import {categorieService} from '../services/categorieService';

const ProduitPage = () => {

    const[produits,setProduits] = useState([]);
    const[categories,setCategories] = useState([]);
    

    const produitObject = {
        nom:'',
        idCategorie:'',
        description:''
    };

    const[newProduit, setNewProduit] = useState(produitObject);
    const[error,setError] = useState(null);

    useEffect(() => {
        fetchProduits();
        fetchCategories();
    },[]);

    const fetchProduits = async () => {
        try {
            const response = await produitService.getAll();
            setProduits(response);
            setError(null);

        }
        catch (err) {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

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
            const request = await produitService.create(newProduit);
            setNewProduit(produitObject);
            fetchProduits();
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
                <h2>Creation de produit</h2>
                <ProduitForm categories = {categories} newProduit={newProduit} setNewProduit={setNewProduit} onSubmit={handleCreate}/>
            </div>
            <div>
                <h2>Liste de produit</h2>
                <ProduitTable produits={produits}/>
            </div>
            {error && <MessageCard mess={error}/>}
        </div>
    );
}
export default ProduitPage;