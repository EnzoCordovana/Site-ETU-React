import { useState, useEffect } from "react";
import Logiciel from "../components/Logiciel";


/**
 * 
 * @returns La page LogicielPage qui affiche la liste des logiciels utiles en récupérant les données depuis une API.
 */
export default function LogicielPage(){
    const [logiciels, setLogiciels] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/logiciels")
        .then(res => res.json())
        .then(data => {setLogiciels(data)
          console.log(data)
        });
    }, []);
    
    return (
        <div>
          {logiciels.map((logiciel, index) => (
            <Logiciel
              key={index}
              name={logiciel.name}
              info={logiciel.info}
              url={logiciel.url}
            />
          ))}
        </div>
    
    )
}