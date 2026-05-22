import {useAdatContext} from "../Context/AdatContext";
export default function Urlap(){
    const {kategoriakLista, szures}=useAdatContext();

    return (
        <div className="urlap-container">
            <lable htmlFor="kat-szuro">Válassz Típust!</lable>
            <select id="kat-szuro" onChange={(e) =>szures(e.target.value)}>
                <option value="">Összes listázása</option>
                {kategoriakLista.map(k=>(
                    <option key={k.id} value={k.id}>{k.nev}</option>
                ))}
            </select>
        </div>
    );
}