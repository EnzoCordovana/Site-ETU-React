import { useState, useEffect } from "react";
import Cours from "../components/Cours";

/**
 * 
 * @returns La page CoursPage qui affiche la liste des cours des professeurs en récupérant les données depuis une API.
 */
export default function CoursPage() {
  const [cours, setCours] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/cours")
      .then(res => res.json())
      .then(data => {setCours(data)
        console.log(data)
      });
  }, []);

  return (
    <div>
      {cours.map((unCours, index) => (
        <Cours
          key={index}
          name={unCours.name}
          cours={unCours.cours}
          lien={unCours.lien}
        />
      ))}
    </div>
  );
}
