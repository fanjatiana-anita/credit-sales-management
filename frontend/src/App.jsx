import { useState } from "react";
import ClientPage from './pages/ClientPage';
import FournisseurPage from './pages/FournisseurPage';
import './assets/css/style.css'
import Sidebar from "./components/Sidebar";
import AppRouter from "./router";

 
export default function App () {
  return (
    <div>
      {/* <FournisseurPage/> */}
      
      <AppRouter/>
    </div>
  );
}