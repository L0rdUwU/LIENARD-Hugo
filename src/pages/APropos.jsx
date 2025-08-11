import React, { useState } from 'react';
import './APropos.css';

const About = () => {
  const [expandedSections, setExpandedSections] = useState({
    formation1: false,
    formation2: false,
    formation3: false,
    experiences1: false,
    experiences2: false,
    experiences3: false,
    autrexp1: false,
    autrexp2: false,
    autrexp3: false,
    autrexp4: false,
    autrexp5: false,
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="about-wrapper">
      
      <video className="bg-video" autoPlay muted loop>
        <source src="/background/TLOUBG.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="about-container">
        {/* Section Formations */}
        <div className="section-box">
          <div className="section-header">Formations</div>
          <div className="section-content">
            {/* Bachelor */}
            <div className="school-block">
              <h3>Bachelor Concepteur Développeur d’Applications</h3>
              <h3>Ou</h3>
              <h3>Bachelor Sciences Informatiques et Numériques - Développeur Full Stack</h3>
              <p className="school-info">CESI ou EPSI Arras | 2025</p>
              <div className={`additional-content ${expandedSections.formation1 ? 'expanded' : ''}`}>
                <div className="content-details">
                </div>
              </div>
            </div>

            {/* BTS SIO */}
            <div className="school-block">
              <h3>BTS SIO (Services Informatiques aux Organisations)</h3>
              <p className="school-info">Lycée Guy Mollet Arras | 2022 - 2025</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('formation2')}
                aria-expanded={expandedSections.formation2}
              >
                {expandedSections.formation2 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.formation2 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Option SLAM (Solutions Logicielles et Applications Métiers)</h4>
                  <ul>
                    <li>Développement d'applications web et mobile</li>
                    <li>Gestion de bases de données relationnelles</li>
                    <li>Cybersécurité et protection des données</li>
                    <li>Conduite de projet informatique</li>
                  </ul>
                  <h4>Projets réalisés :</h4>
                  <ul>
                    <li>Site web de E-commerce</li>
                    <li>Multiples applications Flutter</li>
                    <li>Développement d'API RESTful</li>
                    <li>Conception de système de sauvegarde</li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* BAC */}
            <div className="school-block">
              <h3>Baccalauréat professionnel en communication</h3>
              <p className="school-info">CEJS Arras | 2019 - 2022</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('formation3')}
                aria-expanded={expandedSections.formation3}
              >
                {expandedSections.formation3 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.formation3 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <ul>
                    <li>Apprentissage des fondamentaux du design graphique</li>
                    <li>Utilisation avancée de la suite Adobe (Photoshop, Illustrator, InDesign)</li>
                    <li>Réalisation de supports de communication imprimés et numériques</li>
                    <li>Initiation à la chaîne graphique (pré-presse, impression, diffusion)</li>
                    <li>Conception de projets visuels (affiches, flyers, logos, chartes graphiques)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Compétences */}
        <div className="section-box">
          <div className="section-header">Hard Skills</div>
          <div className="section-content">

          </div>
        </div>

        {/* Section Expériences */}
        <div className="section-box">
          <div className="section-header">Expériences développeur</div>
          <div className="section-content">

            {/* SIG */}
            <div className="school-block">
              <h3>Stage | Société Immercurienne Gymnique</h3>
              <p className="school-info">Saint Laurent Blangy | 2025</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('experiences1')}
                aria-expanded={expandedSections.experiences1}
              >
                {expandedSections.experiences1 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.experiences1 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Refonte du site internet (optimisation, mise à jour, nouvelle
                    fonctionnalité, etc et conception de document administratif)</h4>
                </div>
              </div>
            </div>

            {/* Guy Mollet */}
            <div className="school-block">
              <h3>Stage | Lycée Guy Mollet</h3>
              <p className="school-info">Arras | 2024</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('experiences2')}
                aria-expanded={expandedSections.experiences2}
              >
                {expandedSections.experiences2 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.experiences2 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Modification du site internet du lycée, conception d’une page avec
                    formulaire destiner a faciliter les echanges a l’internationnale</h4>
                </div>
              </div>
            </div>

            {/* Gouzeaucourt */}
            <div className="school-block">
              <h3>Stage | Mairie de Gouzeaucourt</h3>
              <p className="school-info">Distanciel | 2024</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('experiences3')}
                aria-expanded={expandedSections.experiences3}
              >
                {expandedSections.experiences3 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.experiences3 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Conception du site web pour la ville (Présentation, liste des membres,
                    page de contacte, etc).
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Autre Expériences */}
        <div className="section-box">
          <div className="section-header">Autres expériences</div>
          <div className="section-content">

            {/* 1ère autre expérience */}
            <div className="school-block">
              <h3>Stage | La Vie Active</h3>
              <p className="school-info">Arras | 2022</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('autrexp1')}
                aria-expanded={expandedSections.autrexp1}
              >
                {expandedSections.autrexp1 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.autrexp1 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Réalisation d'affiches de publicités numériques et de Flyers pour
                    l'entreprise ainsi que des CV pour des tiers.
                  </h4>
                </div>
              </div>
            </div>

            {/* 2e autre expérience */}
            <div className="school-block">
              <h3>Stage | Cité Nature</h3>
              <p className="school-info">Arras | 2021</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('autrexp2')}
                aria-expanded={expandedSections.autrexp2}
              >
                {expandedSections.autrexp2 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.autrexp2 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Réalisation d'affiches pour la nouvelle exposition "Qu'est-ce qu'on
                    mange" et d'outils de communication pour les réseaux sociaux.</h4>
                </div>
              </div>
            </div>

            {/* 3e autre expérience */}
            <div className="school-block">
              <h3>Stage | Mairie d’Arras</h3>
              <p className="school-info">Arras | 2021</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('autrexp3')}
                aria-expanded={expandedSections.autrexp3}
              >
                {expandedSections.autrexp3 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.autrexp3 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Réalisation d'outils de communication, amélioration du plan de
                    passage des Citadinnes ainsi que divers travaux manuels.</h4>
                </div>
              </div>
            </div>

            {/* 4e autre expérience */}
            <div className="school-block">
              <h3>Stage | Mairie de St Nicolas lez Arras</h3>
              <p className="school-info">Arras | 2021</p>

              <button
                className="toggle-btn"
                onClick={() => toggleSection('autrexp4')}
                aria-expanded={expandedSections.autrexp4}
              >
                {expandedSections.autrexp4 ? 'Afficher moins ▲' : 'En savoir plus ▼'}
              </button>

              <div className={`additional-content ${expandedSections.autrexp4 ? 'expanded' : ''}`}>
                <div className="content-details">
                  <h4>Véctorisation de bâtiments de la ville de St Nicolas ainsi que mise en
                    page de ceux-ci.
                  </h4>
                </div>
              </div>
            </div>

            {/* 5e autre expérience */}
            <div className="school-block">
              <h3>Job Saisonnier E-leclerc </h3>
              <p className="school-info">Dainville | 2024</p>
            </div>

          </div>
        </div>
      </div >
    </div >
  );
};

export default About;