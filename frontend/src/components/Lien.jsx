
/**
 * 
 * @param {string} props.name - Nom du lien
 * @param {string} props.description - Description du lien
 * @param {string} props.url - URL du lien
 * @returns Un composant Lien affichant les informations d'un site utile au département Informatique.
 */
export default function Lien(props){
    return (
        <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-white shadow hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-bold mb-2">{props.name}</h2>
            <p className="text-gray-700 mb-4">{props.description}</p>
            <a
              href={props.url}
              target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline font-medium"
            >
              Visiter {props.name}
            </a>    
        </div>
    );
}