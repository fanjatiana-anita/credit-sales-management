import {BrowserRouter, Routes,Route} from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ClientPage from './pages/ClientPage';
import FournisseurPage from './pages/FournisseurPage';
import CategoriePage from './pages/CategoriePage';
import ProduitPage from './pages/ProduitPage';
import PackPage from './pages/PackPage';
import CommandePage from './pages/CommandePage';

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Sidebar/>
            <Routes>
                <Route path='/clients' element={<ClientPage/>}></Route>
                <Route path='/fournisseurs' element={<FournisseurPage/>}></Route>
                <Route path='/categories' element={<CategoriePage/>}></Route>
                <Route path='/produits' element={<ProduitPage/>}></Route>
                <Route path='/packs' element={<PackPage/>}></Route>
                <Route path='/commandes' element={<CommandePage/>}></Route>
                {/* <Route path='/'></Route> */}
            </Routes>
        
        </BrowserRouter>
    );
}
export default AppRouter;