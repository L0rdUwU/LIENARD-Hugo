import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Projets.css';

const projetsPersoData = [
  {
    id: 6,
    title: "BioCrafter",
    description: "???",
    outils: "Unity, C#",
    image: "./images/images_projets_perso/mistere.png",
    link: "/projets/BioCrafter"
  },
  {
    id: 5,
    title: "Portfolio",
    description: "Mon portfolio. Première utilisation de React, futur intégration ThreeJS pour la pages mistère.",
    outils: "React, Vite",
    image: "./images/images_projets_perso/portfolio.png",
    link: "/projets/Portfolio"
  },
  {
    id: 4,
    title: "Gingerbread",
    description: "Jeu de type 'Clicker'. Découverte du moteur de jeu Unity.",
    outils: "Unity, C#",
    image: "./images/images_projets_perso/gingerbread.png",
    link: "/projets/Gingerbread"
  },
  {
    id: 3,
    title: "TopDownShooter",
    description: "Jeu de tir en vue du dessus. Découverte Unreal Engine.",
    outils: "Unreal Engine, BluePrint",
    image: "./images/images_projets_perso/topdownshooter.png",
    link: "/projets/TopDownShooter"
  },
  {
    id: 2,
    title: "ShipShop",
    description: "Boutique en ligne de PC. Projets de groupe réaliser lors de ma deuxieme années de BTS.",
    outils: "Php/Synfony, API",
    image: "./images/images_projets_perso/shipshop.png",
    link: "/projets/ShipShop"
  },
  {
    id: 1,
    title: "SportsWear",
    description: "Site e-commerce de vêtements et d'accésoires sportifs. Projets réaliser lors de ma première année de BTS.",
    outils: "Php/Synfony",
    image: "./images/images_projets_perso/sportswear.png",
    link: "/projets/ECommerce"
  },
];

const projetsProData = [
  {
    id: 101,
    title: "Cette partie des projets n'attend que d'être remplis ;)",
    description: "???",
    outils: "???",
    image: "./images/images_projets_perso/mistere.png",
    link: "/projets/BankApp"
  },
  {
    id: 102,
    title: "Cette partie des projets n'attend que d'être remplis ;)",
    description: "???",
    outils: "???",
    image: "./images/images_projets_perso/mistere.png",
    link: "/projets/ERP"
  },
  {
    id: 103,
    title: "Cette partie des projets n'attend que d'être remplis ;)",
    description: "???",
    outils: "???",
    image: "./images/images_projets_perso/mistere.png",
    link: "/projets/SocialPro"
  },
];

function Projets() {
  const [activeTab, setActiveTab] = useState('perso');

  return (
    <div className="projets-page">
      <div className="steam-tabs-container">
        <div className="steam-tabs">
          <button
            className={`steam-tab ${activeTab === 'perso' ? 'active' : ''}`}
            onClick={() => setActiveTab('perso')}
          >
            <span className="tab-label">Projets Personnels</span>
          </button>
          <button
            className={`steam-tab ${activeTab === 'pro' ? 'active' : ''}`}
            onClick={() => setActiveTab('pro')}
          >
            <span className="tab-label">Projets Professionnels</span>
          </button>
        </div>
        <div className="tab-glider"></div>
      </div>

      <div className="tab-content">
        {activeTab === 'perso' ? (
          <>
            <h2 className="section-title"></h2>
            <div className="projets-grid">
              {projetsPersoData.map((projet, index) => (
                <ProjetCard 
                  key={projet.id} 
                  projet={projet} 
                  style={{ '--order': index }}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="section-title"></h2>
            <div className="projets-grid">
              {projetsProData.map((projet, index) => (
                <ProjetCard 
                  key={projet.id} 
                  projet={projet}
                  type="pro"
                  style={{ '--order': index }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ProjetCard({ projet, type }) {
  return (
    <div className={`projet-card ${type || ''}`}>
      <div className="card-image-container">
        <img 
          src={projet.image} 
          alt={projet.title} 
          className="projet-image"
          loading="lazy"
        />
        <div className="image-overlay"></div>
      </div>
      <div className="projet-content">
        <h3 className="projet-title">{projet.title}</h3>
        <p className="projet-description">{projet.description}</p>
        <p className="projet-outils">{projet.outils}</p>
        <div className="projet-footer">
          <Link to={projet.link} className="btn-details">
            <span>Voir détails</span>
            <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Projets;