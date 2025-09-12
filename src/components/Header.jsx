import { Link } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, Menu, X, ExternalLink } from "lucide-react";


/**
 * 
 * @returns Le composant Header avec une navigation responsive et des liens externes.
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = [
    {
      title: "Accueil",
      path: "/",
    },
    {
      title: "Ressources",
      path: "/ressources",
      submenu: [
        { title: "Cours des professeurs", path: "/ressources/cours" },
        { title: "Liens utiles", path: "/ressources/liens" },
        { title: "Logiciel utiles", path: "/ressources/logiciels" },
      ],
    },
    {
      title: "Services",
      submenu: [
        { title: "ENT", path: "https://ent.univ-amu.fr/", external: true },
        { title: "AmeTice", path: "https://ametice.univ-amu.fr/", external: true },
        { title: "Outlook", path: "https://outlook.office.com/mail/", external: true },
        { title: "Bibliothèque", path: "https://bu.univ-amu.fr/fr", external: true },
        {title: "Emploi du temps", path:"https://jbedt.omegagroup.fr/", external: true}
      ],
    },
  ];

  const handleMouseEnter = (index) => {
    setActiveDropdown(index);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const renderLink = (item) => {
    if (item.external) {
      return (
        <a
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-gray-200 transition-colors duration-200"
        >
          {item.title}
          <ExternalLink className="w-3 h-3" />
        </a>
      );
    }
    return (
      <Link
        to={item.path}
        className="hover:text-gray-200 transition-colors duration-200"
      >
        {item.title}
      </Link>
    );
  };

  const renderSubmenuLink = (item) => {
    if (item.external) {
      return (
        <a
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
        >
          {item.title}
          <ExternalLink className="w-3 h-3" />
        </a>
      );
    }
    return (
      <Link
        to={item.path}
        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
      >
        {item.title}
      </Link>
    );
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg relative z-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-xl font-bold hover:text-gray-200 transition-colors duration-200"
            >
              Site ETU
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                {item.submenu ? (
                  <button className="flex items-center gap-1 hover:text-gray-200 transition-colors duration-200 focus:outline-none">
                    {item.title}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  renderLink(item)
                )}

                {item.submenu && (
                  <div
                    className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 transition-all duration-200 ${
                      activeDropdown === index
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <div className="py-2">
                      {item.submenu.map((subItem, subIndex) => (
                        <div key={subIndex}>
                          {renderSubmenuLink(subItem)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <button
            className="md:hidden p-2 hover:bg-blue-700 rounded-lg transition-colors duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        <div
          className={`md:hidden bg-blue-600 border-t border-blue-500 transition-all duration-300 ${
            mobileMenuOpen
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <nav className="px-6 py-4 space-y-2">
            {menuItems.map((item, index) => (
              <div key={index}>
                {item.submenu ? (
                  <>
                    <button
                      className="w-full flex items-center justify-between py-2 hover:text-gray-200 transition-colors duration-200"
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === index ? null : index
                        )
                      }
                    >
                      {item.title}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {activeDropdown === index && (
                      <div className="pl-4 space-y-1">
                        {item.submenu.map((subItem, subIndex) => (
                          <div key={subIndex} className="py-1">
                            {subItem.external ? (
                              <a
                                href={subItem.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors duration-200"
                              >
                                {subItem.title}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <Link
                                to={subItem.path}
                                className="block text-gray-200 hover:text-white transition-colors duration-200"
                              >
                                {subItem.title}
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="py-2">{renderLink(item)}</div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}