/**
 * 
 * @param {string} props.name - Nom du logiciel
 * @param {string} props.info - Description du logiciel
 * @param {string} props.url - URL du logiciel
 * @returns Un composant Logiciel affichant les informations d'un logiciel.
 */
export default function Logiciel(props) {
  return (
        <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-white shadow hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-bold mb-2">{props.name}</h2>
            <p className="text-gray-700 mb-4">{props.info}</p>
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
