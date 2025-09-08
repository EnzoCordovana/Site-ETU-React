import Cours from "../components/Cours";

export default function CoursPage() {
  const profs = [
    { name: "Alain Casali", cours: ["C++"], lien: "https://ens.casali.me/accueil-enseignement/" },
    { name: "Mickael Martin-Nevot", cours: ["Linux", "HTML", "CSS", "SQL", "PL/SQL", "PHP"], lien: "https://www.mickael-martin-nevot.com/univ-amu/iut/but-informatique/" },
    { name: "Morgan Morancey", cours: ["Python", "Pandas", "Matplotlib"], lien: "https://mmorancey.perso.math.cnrs.fr/TutorielPython.html" },
    { name: "Frédéric Flouvat", cours: ["Java"], lien: "https://amubox.univ-amu.fr/s/7yNmac4wxbq7zJL" },
    { name: "Samir Chtioui", cours: ["Structures de données", "Diagrammes"], lien: "https://amubox.univ-amu.fr/s/CPWtzDRm8cXoLtC" },
  ];

  return (
    <div>
      {profs.map((prof, index) => (
        <Cours
          key={index}
          name={prof.name}
          cours={prof.cours}
          lien={prof.lien}
        />
      ))}
    </div>
  );
}
