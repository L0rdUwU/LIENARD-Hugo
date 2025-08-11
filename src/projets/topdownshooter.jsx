import { useRef } from 'react';
import { Link } from 'react-router-dom';
import './TopDownShooter.css'; // Créez ce fichier CSS

function TopDownShooter() {
  const videoRef = useRef(null);

  return (
    <div className="project-page">
      {/* Header avec bouton retour */}
      <header className="project-header">
        <Link to="/projets" className="back-button">
          ← Retour aux projets
        </Link>
        <h1 className="project-title">TOP DOWN SHOOTER</h1>
        <div className="project-meta">
          <span className="project-date">Réalisé en 2025</span>
          <span className="project-tags">
            <span className="tag">Unreal Engine</span>
            <span className="tag">Blueprints</span>
            <span className="tag">3D</span>
          </span>
        </div>
      </header>

      {/* Bannière vidéo */}
      <section className="project-hero">
        <div className="video-container">
          <video 
            ref={videoRef}
            controls
            poster="/images/images_projets_perso/topdownshooter.png"
            className="project-video"
          >
            <source src="/videos/topdownshooterdemo.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas les vidéos HTML5.
          </video>
        </div>
      </section>

      {/* Contenu principal */}
      <main className="project-content">
        {/* Section introduction */}
        <section className="project-section">
          <h2 className="section-title">CONCEPT DU JEU</h2>
          <p className="section-text">
            Un shooter en vue de dessus où le joueur affronte des vagues d'ennemis...
          </p>
        </section>

        {/* Section caractéristiques */}
        <section className="project-section features">
          <div className="feature">
            <h3 className="feature-title">MÉCANIQUES DE JEU</h3>
            <ul className="feature-list">
              <li>Safe zone</li>
              <li>Die and Retry</li>
              <li>IA ennemie</li>
            </ul>
          </div>

          <div className="feature">
            <h3 className="feature-title">TECHNOLOGIES</h3>
            <ul className="feature-list">
              <li>Unreal Engine 5</li>
              <li>Blueprints pour le gameplay</li>
              <li>Modèles 3D custom</li>
            </ul>
          </div>
        </section>

        {/* Gallerie screenshots */}
        <section className="project-gallery">
          <h2 className="section-title">GALERIE</h2>
          <div className="screenshots">
            <img src="/images/projets/topdown-1.jpg" alt="Gameplay 1" />
            <img src="/images/projets/topdown-2.jpg" alt="Gameplay 2" />
            <img src="/images/projets/topdown-3.jpg" alt="Gameplay 3" />
          </div>
        </section>

        {/* Section défis */}
        <section className="project-section challenges">
          <h2 className="section-title">DÉFIS RENCONTRÉS</h2>
          <div className="challenge">
            <h3>...</h3>
            <p>...</p>
          </div>
          <div className="challenge">
            <h3>...</h3>
            <p>...</p>
          </div>
        </section>

        {/* CTA */}
        <div className="project-cta">
          <Link to="/projets" className="cta-button">
            Voir mes autres projets
          </Link>
        </div>
      </main>
    </div>
  );
}

export default TopDownShooter;