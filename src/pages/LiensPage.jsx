import Lien from "../components/Lien";

export default function LiensPage(){
    const liens=[
        {name:"VDI", description: "Service de poste de travail AMU virtualisé. (En maintenance)", url:"https://labtech.univ-amu.fr/portal/webclient/#/launchitems"},
        {name:"ChatGPT", description: "LLM Chatbot", url:"https://chatgpt.com/"},
        {name:"Gemini", description: "LLM Chatbot géré par Google", url:"https://gemini.google.com/app?hl=fr"},
        {name:"Canva", description: "Outil de conception graphique", url:"https://www.canva.com/fr_fr/"},
        {name:"Notion", description: "Outil de prise de notes et de gestion de projets", url:"https://www.notion.so/"},
        {name:"GitHub", description: "Plateforme d'hébergement et de gestion de code source", url:"https://github.com/"},
        {name: "YAIP Java", description: "Exercices de Java pour la ressource R2.01.", url: "https://www3.ntu.edu.sg/home/ehchua/programming/index.html"},
        {name: "Distrosea", description: "Outil d'essai de distribution Linux.", url: "https://distrosea.com/fr/"},
        {name: "w3schools", description: "Site web éducatif pour l'apprentissage informatique.", url: "https://www.w3schools.com/howto/"},
        {name: "Discord", description: "Plateforme de messagerie instantanée.", url: "https://discord.com/channels/@me"},
        {name: "Figma", description: "Editeur de graphiques et outil de prototypage.", url: "https://www.figma.com/fr-fr/"}
    ];
        


        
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