import { Link } from 'react-router-dom';
import heroImage from '../../../assets/imagens/blog-featured.webp';
import fotoTurma from '../../../assets/home/hero2.webp';
import './HeroSection.css';

const ROTAS = { contato: '/contato', solucoes: '/solucoes' };

/* Links genéricos — é só trocar os endereços depois */
const REDES = [
  {
    id: 'instagram',
    rotulo: 'Instagram da Expand Jr.',
    href: 'https://www.instagram.com/expandjr?srtk=MWhzc3ozazEzNXVyZA==',
    externo: true,
  },
  {
    id: 'linkedin',
    rotulo: 'LinkedIn da Expand Jr.',
    href: 'https://www.linkedin.com/company/expandjr',
    externo: true,
  },
  {
    id: 'email',
    rotulo: 'Enviar e-mail para a Expand Jr.',
    href: 'mailto:comercial.expandjr.ufrj@gmail.com',
    externo: false,
  },
];

function Icone({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const ICONES = {
  instagram: (
    <Icone>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </Icone>
  ),
  linkedin: (
    <Icone>
      <rect x="3" y="9" width="4" height="12" rx="1" />
      <circle cx="5" cy="4.6" r="1.8" />
      <path d="M10 21V9h4v1.8c.8-1.3 2.2-2.1 3.9-2.1 3 0 4.1 2 4.1 4.8V21h-4v-6.6c0-1.3-.5-2.1-1.7-2.1S14 13.1 14 14.4V21z" />
    </Icone>
  ),
  email: (
    <Icone>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </Icone>
  ),
};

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

      <div className="home-hero-inner">
        <div className="home-hero-content">
          <span className="home-hero-eyebrow">Expand Jr · UFRJ</span>
          <h1 id="home-hero-title" className="home-hero-title">
            Estratégia Global e Consultoria em <span className="home-hero-realce">Relações Internacionais</span>
          </h1>
          <p className="home-hero-text">
            Do atendimento individual à gestão corporativa, levamos inteligência estratégica para demandas locais e globais.
          </p>
          <div className="home-hero-actions">
            <Link className="home-hero-btn home-hero-btn--primario" to={ROTAS.contato}>Entre em contato</Link>
            <Link className="home-hero-btn home-hero-btn--secundario" to={ROTAS.solucoes}>Nossos serviços</Link>
          </div>

          <ul className="home-hero-socials" aria-label="Redes sociais e contato">
            {REDES.map((rede) => (
              <li key={rede.id}>
                <a
                  className="home-hero-social"
                  href={rede.href}
                  aria-label={rede.rotulo}
                  {...(rede.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {ICONES[rede.id]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="home-hero-foto">
          <img
            src={fotoTurma}
            alt="Equipe da Expand Jr. reunida no prédio histórico da UFRJ, segurando a bandeira da empresa"
            width="1600"
            height="1200"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}