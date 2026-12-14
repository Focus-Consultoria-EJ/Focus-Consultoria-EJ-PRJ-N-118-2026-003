import './Footer.css';
import { Link } from 'react-router-dom';

import iconInstagram from '../../assets/icons/instagram.svg';
import iconLinkedin from '../../assets/icons/linkedin.svg';
import iconMail from '../../assets/icons/mail.svg';
import logoExpand from '../../assets/ExpandBranco.webp';

export function Footer() {
  return (
    <footer className="footer">
      
      <div className="footer-content">
        <div className="footer-brand">
          <Link className="footer-logo" to="/" aria-label="Expand Jr. - início">
            <img src={logoExpand} alt="Expand Jr." />
          </Link>
          <p>
            Empresa Júnior de Relações Internacionais da
            UFRJ. <br />Consultoria internacional de alto impacto.
          </p>
        </div>

        <nav className="footer-nav">
          <Link to="/quem-somos">Quem Somos</Link>
          <Link to="/solucoes">Soluções</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contato">Contato</Link>
        </nav>

        <div className="footer-social">
          <a href="https://www.instagram.com/expandjr?srtk=MWhzc3ozazEzNXVyZA==" target="_blank" rel="noreferrer">
            <img src={iconInstagram} alt="Instagram" />
          </a>
          <a href="https://www.linkedin.com/company/expandjr" target="_blank" rel="noreferrer">
            <img src={iconLinkedin} alt="LinkedIn" />
          </a>
          <a href="mailto:comercial.expandjr.ufrj@gmail.com" target="_blank" rel="noreferrer">
            <img src={iconMail} alt="E-mail" />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Expand Jr. Todos os direitos reservados.</p>
        <Link className="footer-privacy-link" to="/politica-de-privacidade">
          Política de Privacidade
        </Link>
      </div>
    </footer>
  );
}