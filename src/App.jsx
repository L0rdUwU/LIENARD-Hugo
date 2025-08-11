import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Accueil from './pages/Accueil';
import APropos from './pages/APropos';
import Projets from './pages/Projets';
import Models3d from './pages/Models3d';
import Contact from './pages/Contact';
import AudioPlayer from './components/AudioPlayer';
// Import projets
import Portfolio from "./projets/Portfolio";
import Gingerbread from "./projets/Gingerbread";
import ECommerce from "./projets/ECommerce";
import TopDownShooter from "./projets/topdownshooter";
import ShipShop from "./projets/ShipShop";
import BioCrafter from "./projets/BioCrafter";
import './App.css';
import { useState } from 'react';

function App() {
  const [langue, setLangue] = useState("fr");
  const [theme, setTheme] = useState("light");
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);

  const languages = [
    { value: "fr", label: "FR" },
    { value: "en", label: "EN" },
    { value: "es", label: "ES" },
  ];

  const themes = [
    { value: "light", label: "Par défaut" },
    { value: "dark", label: "Cyberpunk" },
    { value: "dark2", label: "Epicéa" },
  ];

  const handleLanguageSelect = (value) => {
    setLangue(value);
    setShowLanguageDropdown(false);
    console.log("Langue sélectionnée :", value);
  };

  const handleThemeSelect = (value) => {
    setTheme(value);
    setShowThemeDropdown(false);
    console.log("Thème sélectionné :", value);
  };

  return (
    <Router>
      <div className="app">
        {/* Barre secondaire */}
        <nav className="navbar-top">
          <NavLink to="/keyestudio" className="nav-btn-small">KeyeStudio</NavLink>
          <NavLink to="/contact" className="nav-btn-small">Contact</NavLink>

          {/* Dropdown Langue */}
          <div className="dropdown-container">
            <button
              className="dropdown-button"
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            >
              Langue
            </button>
            {showLanguageDropdown && (
              <div className="dropdown-options">
                {languages.map((lang) => (
                  <div
                    key={lang.value}
                    className={`dropdown-option ${
                      langue === lang.value ? "selected" : ""
                    }`}
                    onClick={() => handleLanguageSelect(lang.value)}
                  >
                    {lang.label}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dropdown Thème */}
          <div className="dropdown-container">
            <button
              className="dropdown-button"
              onClick={() => setShowThemeDropdown(!showThemeDropdown)}
            >
              Thème
            </button>
            {showThemeDropdown && (
              <div className="dropdown-options">
                {themes.map((th) => (
                  <div
                    key={th.value}
                    className={`dropdown-option ${
                      theme === th.value ? "selected" : ""
                    }`}
                    onClick={() => handleThemeSelect(th.value)}
                  >
                    {th.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Barre principale */}
        <nav className="navbar">
          <NavLink to="/" className="nav-btn">ACCUEIL</NavLink>
          <NavLink to="/apropos" className="nav-btn">A PROPOS</NavLink>
          <NavLink to="/projets" className="nav-btn">PROJETS</NavLink>
          <NavLink to="/models3d" className="nav-btn">???</NavLink>
          <span className="nav-name">LIENARD HUGO</span>
        </nav>

        {/* Routeur */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/apropos" element={<APropos />} />
            <Route path="/projets" element={<Projets />} />
            <Route path="/models3d" element={<Models3d />} />
            <Route path="/contact" element={<Contact />} />
            {/* Routes Projets */}
            <Route path="/projets/Portfolio" element={<Portfolio />} />
            <Route path="/projets/Gingerbread" element={<Gingerbread />} />
            <Route path="/projets/ECommerce" element={<ECommerce />} />
            <Route path="/projets/topdownshooter" element={<TopDownShooter />} />
            <Route path="/projets/ShipShop" element={<ShipShop />} />
            <Route path="/projets/BioCrafter" element={<BioCrafter />} />
          </Routes>
        </div>
      </div>

      <footer className="footer">
        <p className="footer-text">© 2025 LIENARD HUGO</p>
      </footer>
    </Router>
  );
}

export default App;