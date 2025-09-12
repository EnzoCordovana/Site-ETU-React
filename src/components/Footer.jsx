import { ExternalLink} from "lucide-react";
import { DiGithubBadge } from "react-icons/di";


/**
 * 
 * @returns Le composant Footer avec des informations sur le projet et les développeurs.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const developers = [
    {
      name: "Maxence TORCHIN",
      github: "https://github.com/TORCHIN-Maxence-24020376",
    },
    {
      name: "Cyril TAMINE",
      github: "https://github.com/TAMINE-CYRIL",
    },
  ];

  return (
    <footer className="bg-blue-600 text-white border-t border-blue-500/30">
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">

        <div className="grid md:grid-cols-3 gap-12">

          <div>
            <h3 className="text-2xl font-bold mb-4">Apporter votre contribution</h3>
            <p className="text-gray-200 mb-4 leading-relaxed">
              Participez à l’évolution du projet en proposant vos idées et vos pull requests sur GitHub.
            </p>
            <a
              href="https://github.com/TAMINE-CYRIL/Site-ETU-React"
              className="flex items-center gap-2 text-gray-100 hover:text-white transition-colors"
              aria-label="Accéder au dépôt GitHub"
            >
              <ExternalLink size={18} />
              Dépôt GitHub
              <DiGithubBadge size={18} />
            </a>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">À propos</h3>
            <p className="text-gray-200 leading-relaxed">
              Refonte moderne du Site ETU originalement créé par Maxence, puis refait par Cyril, réalisée avec ReactJS, NodeJS et TailwindCSS.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Notre équipe</h3>
            <div className="space-y-4">
              {developers.map((dev, index) => (
                <div
                  key={index}
                  className="bg-blue-700 rounded-xl p-4 shadow-md hover:shadow-lg transition"
                >
                  <h4 className="font-semibold text-lg mb-2">{dev.name}</h4>
                  <a
                    href={dev.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-200 hover:text-white"
                    aria-label={`Profil GitHub de ${dev.name}`}
                  >
                    <DiGithubBadge size={18} />
                    GitHub
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center text-gray-300 text-sm border-t border-gray-600 pt-6">
          © {currentYear} Projet ETU — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
