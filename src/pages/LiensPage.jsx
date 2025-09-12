import Lien from "../components/Lien";
import { useState, useEffect } from "react";

/**
 * 
 * @returns La page LiensPage qui affiche la liste des liens utiles en récupérant les données depuis une API.
 */
export default function LiensPage(){
  const [liens, setLiens] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/liens")
      .then(res => res.json())
      .then(data => {setLiens(data)
        console.log(data)
      });
  }, []);


    return (
        <div>
          {liens.map((lien, index) => (
            <Lien
              key={index}
              name={lien.name}
              description={lien.description}
              url={lien.url}
            />
          ))}
        </div>
);
}