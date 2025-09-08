export default function Cours({ name, cours, lien }) {
  return (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-bold mb-4">{name}</h2>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {cours.map((c, idx) => (
          <span
            key={idx}
            className="text-gray-700 bg-blue-200 px-3 py-1 rounded-md text-sm"
          >
            {c}
          </span>
        ))}
      </div>

      <a
        href={lien}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline font-medium"
      >
        Voir les cours de {name}
      </a>
    </div>
  );
}
