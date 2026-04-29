import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import AppRouter from "../router";


const Sidebar = ()=> {
    return (
        <div>
            <div>
            </div>
            <div>
                {/* <Link to="/">Home</Link> */}
                <Link to="/clients">Clients</Link>
                <Link to="/fournisseurs">Fournisseurs</Link>
                <Link to="/categories">Categories</Link>
                <Link to="/produits">Produits</Link>
                <Link to="/packs">Packs</Link>
                <Link to="/commandes">Commandes</Link>
            </div>
        </div>
    );
}
export default Sidebar;