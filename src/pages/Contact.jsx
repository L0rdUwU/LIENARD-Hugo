import { useEffect } from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <h1>CONTACT</h1>
       <hr className="separator" />
       <h2 className="contact-subtitle">N’hésitez pas à me contacter :)</h2>
      <form
        className="contact-form"
        action="mailto:lienardh295@gmail.com"
        method="POST"
        encType="text/plain"
      >
        <label>Nom</label>
        <input type="text" name="name" required />

        <label>Email</label>
        <input type="email" name="email" required />

        <label>Message</label>
        <textarea name="message" rows="5" required />

        <button type="submit">Envoyer</button>
      </form>

      {/* Section réseaux sociaux */}
      <div className="contact-socials">
        <a
          href="https://www.linkedin.com/in/hugo-lienard-0b8684276/" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="social-icon"
        >
          {/* Icône LinkedIn SVG */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="#c7d5e0">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11.75 20.5h-3v-11h3v11zm-1.5-12.5c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.25 12.5h-3v-5.5c0-1.379-1.121-2.5-2.5-2.5s-2.5 1.121-2.5 2.5v5.5h-3v-11h3v1.5c.642-1.125 2.063-1.5 3.125-1.5 2.071 0 3.75 1.679 3.75 3.75v7.25z"/>
          </svg>
        </a>

        <a
          href="https://github.com/L0rdUwU" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="social-icon"
        >
          {/* Icône GitHub SVG */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="#c7d5e0">
            <path d="M12 0C5.372 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577v-2.23c-3.338.726-4.033-1.416-4.033-1.416-.546-1.386-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.086 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.76-1.605-2.665-.303-5.467-1.333-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.018.004 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.48 5.921.43.372.823 1.102.823 2.222v3.293c0 .32.218.694.825.576C20.565 21.796 24 17.298 24 12c0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default Contact;
