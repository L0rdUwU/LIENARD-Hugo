import './Accueil.css';
import { Typewriter } from 'react-simple-typewriter';
import { FaChevronDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Accueil() {
  const navigate = useNavigate();
  return (

    <div className="home-page">

      {/* SECTION 1 */}
      <section className="section1">
        <div className="home-container1">
          <h1 className="typing-title">
            <Typewriter
              words={['BIENVENUE SUR MON PORTFOLIO']}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h1>
          <hr className="separator" />
          <p className="subtitle">
            Bienvenue dans mon espace de création. Vous y découvrirez mes projets personnels, d’expérimentations et de réalisations plus ou moin abouties, tous animés par la même passion : le developpement. Ce portfolio est le reflet de mon âme, de mes idées et de mon envie constante d’apprendre et de créer.
          </p>
          <FaChevronDown size={60} color="#1a9fff" />
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="section2">
        <h1 className="presentation">Faisons connaissance :)</h1>
        <hr className="separator" />
        <p className="subtitle2">
          Avant toute chose, je me présente. J'ai 21 ans et je suis actuellement à la recherche d'une alternance. Je vous présente mon portfolio qui retrace mon parcours personnel et professionnel.
          Au fil de mes formations et de mes expériences, je me suis découvert une veritable passion pour la création et la conception de projets numérique.
          Je vous invite à consulter le panel de mes compétences ainsi que mon parcours.
        </p>
        <button className="simple-button" onClick={() => navigate('/apropos')}>
          En savoir plus
        </button>
      </section>

      {/* SECTION 3 */}
      <section className="section3">
        <h1 className="alternance">A LA RECHERCHE D'UNE ALTERNANCE</h1>
        <hr className="separator" />
        <p className="subtitle2">
          Je suis activement à la recherche d’une alternance en développement d'application web ou fullstack. Curieux, adaptable et motivé, je souhaite intégrer une équipe dynamique afin de renforcer mes compétences et participer à des projets concrets.
        </p>
        <div className="button-group">
          <a href="../cv_lettre/CV Alternance.pdf" download className="dl-button">
            Télécharger mon CV
          </a>
        </div>
      </section>

    </div>
  );
}

export default Accueil;
