import { Link } from 'react-router-dom';
import heroImage from '../../../assets/home/hero.webp';
import './HeroSection.css';

const ROTAS = { contato: '/contato', solucoes: '/solucoes' };

export default function HeroSection() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <img
        className="home-hero-bg"
        src={heroImage}
        alt=""
        width="1600"
        height="1200"
        fetchPriority="high"
      />
      <div className="home-hero-overlay" aria-hidden="true" />

      <div className="home-hero-content">
        <span className="home-hero-eyebrow">Expand Jr. · UFRJ</span>
        <h1 id="home-hero-title" className="home-hero-title">
          Comércio Exterior e Consultoria Internacional
        </h1>
        <p className="home-hero-text">
          Expanda seus horizontes através das nossas soluções internacionais de alto impacto.
        </p>
        <div className="home-hero-actions">
          <Link className="home-hero-btn home-hero-btn--primario" to={ROTAS.contato}>Entre em contato</Link>
          <Link className="home-hero-btn home-hero-btn--secundario" to={ROTAS.solucoes}>Nossos serviços</Link>
        </div>
      </div>
    </section>
  );
}