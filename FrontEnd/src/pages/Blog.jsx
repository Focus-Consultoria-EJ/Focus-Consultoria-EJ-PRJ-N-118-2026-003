import './Styles/BlogStyles.css';
import { useState } from "react";
import blogFeatured from "../assets/imagens/blog-featured.jpg";
import blogHeroPanda from "../assets/imagens/blog-hero-panda.webp";

const artigos = [
  {
    id: 1,
    categoria: 'Comércio Exterior',
    titulo: 'O futuro do comércio exterior: Inteligência artificial e Comércio digital',
    resumo: 'Como a inteligência artificial e as plataformas digitais estão redesenhando as cadeias globais de valor e o que isso',
    data: 'set. de 2026',
    dataISO: '2026-09-15',
    imagem: blogFeatured,
    link: '#',
  },
  {
    id: 2,
    categoria: 'Cultura e RI',
    titulo: 'Negociação intercultural: como fechar negócios com parceiros do Oriente Médio',
    resumo: 'Do ritmo das reuniões à construção de confiança, conheça práticas culturais que fazem diferença nas negociações com países do Golfo.',
    data: 'ago. de 2026',
    dataISO: '2026-08-15',
    imagem: blogFeatured,
    link: '#',
  },
  {
    id: 3,
    categoria: 'Geopolítica',
    titulo: 'Negociação intercultural: como fechar negócios com parceiros do Oriente Médio',
    resumo: 'Do ritmo das reuniões à construção de confiança, conheça práticas culturais que fazem diferença nas negociações com países do Golfo.',
    data: 'ago. de 2026',
    dataISO: '2026-08-16',
    imagem: blogFeatured,
    link: '#',
  },
  {
    id: 4,
    categoria: 'Comércio Exterior',
    titulo: 'O futuro do comércio exterior: Inteligência artificial e Comércio digital',
    resumo: 'Como a inteligência artificial e as plataformas digitais estão redesenhando as cadeias globais de valor e o que isso',
    data: 'set. de 2026',
    dataISO: '2026-09-16',
    imagem: blogFeatured,
    link: '#',
  },
];

const CATEGORIAS_BASE = ['Comércio Exterior', 'Cultura e RI', 'Geopolítica', 'Notícias'];

const ordPorDataDesc = (a, b) => new Date(b.dataISO) - new Date(a.dataISO);

const categorias = [
  'Todos',
  ...new Set([...CATEGORIAS_BASE, ...artigos.map((a) => a.categoria)]),
];

function Blog() {
  const [filtro, setFiltro] = useState('Todos');

  // Destaque: o artigo mais recente + os 2 seguintes (cards laterais)
  const ordenados = [...artigos].sort(ordPorDataDesc);
  const [destaque, ...demais] = ordenados;
  const laterais = demais.slice(0, 2);

  const artigosFiltrados = ordenados.filter(
    (artigo) => filtro === 'Todos' || artigo.categoria === filtro
  );

  return (
    <main className="blog-page">
      {/* ===== BACKGROUND ANIMADO ===== */}
      <div className="blog-bg" aria-hidden="true">
        <div className="blog-bg-fixed">
          <span className="blob blob-1" />
          <span className="blob blob-2" />
          <span className="blob blob-3" />
          <span className="blob blob-4" />
          <span className="blog-bg-grid" />
          <span className="anel anel-1" />
          <span className="anel anel-2" />
        </div>
      </div>

      {/* ===== HERO ===== */}
      <header className="blog-hero">
        <div className="blog-wrap">
          <div className="blog-hero-card">
            <div className="blog-hero-texto">
              <span className="blog-eyebrow">Blog</span>
              <h1>
                Veja mais sobre <span className="texto-colorido">nosso Blog!</span>
              </h1>
              <p className="blog-lead">
                Artigos práticos que abrangem{' '}
                <strong>Relações Internacionais, Geopolítica e Comércio Exterior</strong>, como{' '}
                <strong>tendências de mercado</strong>, conceitos fundamentais e análises de
                conjuntura. Além de oferecer <strong>insights valiosos</strong>, como desafios da
                internacionalização e novidades do setor.
              </p>
            </div>

            <div className="blog-hero-foto">
              <img
                src={blogHeroPanda}
                alt="Jovem sorrindo e segurando a mascote, um panda de pelúcia"
                width="1252"
                height="1102"
              />
            </div>
          </div>
        </div>
      </header>

      {/* ===== EM DESTAQUE ===== */}
      {destaque && (
        <section className="blog-section" aria-labelledby="titulo-destaque">
          <div className="blog-wrap">
            <div className="section-header">
              <h2 id="titulo-destaque">
                Em <span className="texto-colorido">destaque</span>
              </h2>
              <a href="#artigos" className="ver-todos">
                Ver todos <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="destaque-grid">
              <a href={destaque.link} className="destaque-principal">
                <img src={destaque.imagem} alt="" />
                <div className="destaque-overlay" />
                <div className="destaque-conteudo">
                  <span className="chip">{destaque.categoria}</span>
                  <h3>{destaque.titulo}</h3>
                  <p>{destaque.resumo}</p>
                  <span className="ler-artigo">
                    Ler artigo <span aria-hidden="true">→</span>
                  </span>
                </div>
              </a>

              {laterais.length > 0 && (
                <div className="destaque-laterais">
                  {laterais.map((artigo) => (
                    <a key={artigo.id} href={artigo.link} className="destaque-lateral">
                      <img src={artigo.imagem} alt="" />
                      <div className="destaque-lateral-texto">
                        <span className="chip">{artigo.categoria}</span>
                        <h3>{artigo.titulo}</h3>
                        <time dateTime={artigo.dataISO}>{artigo.data}</time>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ===== ARTIGOS ===== */}
      <section className="blog-section blog-section--artigos" id="artigos" aria-labelledby="titulo-artigos">
        <div className="blog-wrap">
          <div className="section-header">
            <h2 id="titulo-artigos">
              Todos os <span className="texto-colorido">artigos</span>
            </h2>
          </div>

          <div className="filtros" role="group" aria-label="Filtrar artigos por categoria">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filtro-btn ${filtro === cat ? 'active' : ''}`}
                aria-pressed={filtro === cat}
                onClick={() => setFiltro(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="artigos-grid">
            {artigosFiltrados.length > 0 ? (
              artigosFiltrados.map((artigo, i) => (
                <a
                  key={artigo.id}
                  href={artigo.link}
                  className="card-artigo"
                  style={{ '--i': i }}
                >
                  <div className="card-artigo-img">
                    <img src={artigo.imagem} alt="" loading="lazy" />
                  </div>
                  <div className="card-artigo-corpo">
                    <span className="chip">{artigo.categoria}</span>
                    <h3>{artigo.titulo}</h3>
                    <p>{artigo.resumo}</p>
                    <div className="card-artigo-rodape">
                      <time dateTime={artigo.dataISO}>{artigo.data}</time>
                      <span className="ler-artigo">
                        Ler artigo <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </a>
              ))
            ) : (
              <p className="sem-artigo">Ainda não publicamos nenhum artigo por aqui.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Blog;