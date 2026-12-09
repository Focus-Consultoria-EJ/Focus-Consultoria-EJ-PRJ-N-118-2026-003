import { Link } from 'react-router-dom';
import heroImage from '../../../assets/home/hero.jpg';
import './HeroSection.css';

const ROTAS = { contato: '/contato', solucoes: '/solucoes' };

export default function HeroSection() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <img className="home-hero-bg" src={heroImage} alt="" />
      <div className="home-hero-overlay" aria-hidden="true" />

      <div className="home-hero-content">
        <span className="home-hero-eyebrow">EXPAND JR. · UFRJ</span>
        <h1 id="home-hero-title" className="home-hero-title">
          Consultoria <span className="home-realce">Internacional</span>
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