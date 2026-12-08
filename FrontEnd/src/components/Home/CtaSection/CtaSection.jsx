import { Link } from 'react-router-dom';
import './CtaSection.css';

const TEXTOS = {
  rotulo: 'NÃO SABE POR ONDE COMEÇAR?',
  titulo: 'Em uma conversa, identificamos os caminhos para levar o seu negócio ao mercado internacional.',
  botao: { texto: 'Fale com a gente', para: '/contato' },
};

function IconeSeta() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CtaSection() {
  return (
    <section className="home-cta" aria-labelledby="home-cta-title">
      <div className="home-cta-container">
        <div className="home-cta-card">
          <div className="home-cta-content">
            <p className="home-cta-eyebrow">{TEXTOS.rotulo}</p>
            <h2 id="home-cta-title" className="home-cta-title">
              {TEXTOS.titulo}
            </h2>
          </div>
          <Link to={TEXTOS.botao.para} className="home-cta-btn">
            {TEXTOS.botao.texto}
            <IconeSeta />
          </Link>
        </div>
      </div>
    </section>
  );
}
