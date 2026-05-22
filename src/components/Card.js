import {useAdatContext} from "../Context/AdatContext";

export default function Card(esemenyek){
    const {getKategoriak}=useAdatContext();
    const kategoriak={
        1:"zene",
        2: "tánc",
        3: "oktatás",
        4: "mozgás",
        5: "sport",
        6: "kultúra",
        7: "kirándulás",
    };
    return (
        <div className="esemeny-card">
            <div className="esemeny-tartalom">
                <h2>{kategoriak[esemenyek.esemeny_nev]}</h2>
                <h3>{kategoriak[esemenyek.kategoria_id]}</h3>
                <p className="datum">{esemenyek.datum}</p>
                <p className="leiras">{esemenyek.leiras}</p>
                <p className="ar"> {esemenyek.ar.toLocateString("hu-HU")}Ft</p>
                <button 
                onClick={()=>getKategoriak(esemenyek.kategoria_id)}>
                    Én is részt veszek
                </button>
            </div>
        </div>
    );
}