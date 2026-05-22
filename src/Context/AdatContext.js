import { createContext,useContext,useState,useEffect } from "react";
import api from "../serve/api";

const AdatContext=createContext();
export const AdatProvider=({children})=>{
    const[kategoriakLista, setKategoriakLista]=useState([]);
    const[esemenyekLista, setEsemenyekLista]=useState([]);

    const getKategoriak=async()=>{
        const response=await api.get("/api/kategoriak");
        setKategoriakLista(response.data);
    }
    const getEsemenyek=async()=>{
        const response =await api.get("/api/esemenyek");
        setEsemenyekLista(response.data);
    }
    useEffect(()=>{
        getKategoriak();
        getEsemenyek();
    },[]);
    return (
        <AdatContext.Provider value={{kategoriakLista,esemenyekLista,getEsemenyek,getKategoriak}}>
            {children}
        </AdatContext.Provider>
    );
};
export function useAdatContext(){
    const context=useContext(AdatProvider);
    return context;
}