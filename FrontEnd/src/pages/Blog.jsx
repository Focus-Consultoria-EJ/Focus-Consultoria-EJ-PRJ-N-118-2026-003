import './Styles/BlogStyles.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import blogFeatured from '../assets/imagens/blog-featured.webp';
import blogHeroPanda from '../assets/imagens/blog-hero-panda.webp';

import { listarPostsPublicados } from '../services/BlogService.js';
import {
  listarCategorias,
  obterUrlCapa
} from '../services/PostsService.js';
import PageMetadata from '../components/SEO/PageMetadata.jsx';

function formatarData(data) {
  if (!data) return '';

  return new Date(data).toLocaleDateString('pt-BR', {
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Sao_Paulo'
  });
}

function exibirCategorias(artigo) {
  return artigo.categorias
    .map((categoria) => categoria.nome)
    .join(' • ');
}

function Blog() {
  const [artigos, setArtigos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtro, setFiltro] = useState('Todos');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;

    async function carregarBlog() {
      try {
        setCarregando(true);
        setErro('');

        const [posts, categoriasBanco] = await Promise.all([
          listarPostsPublicados(),
          listarCategorias()
        ]);

        const artigosFormatados = posts.map((post) => ({
          id: post.id,
          titulo: post.titulo,
          resumo: post.resumo,
          data: formatarData(post.dataPublicacao),
          dataISO: post.dataPublicacao,
          imagem: obterUrlCapa(post.capa) || blogFeatured,
          categorias: (post.POST_CATEGORIA ?? [])
            .map((relacao) => relacao.CATEGORIA)
            .filter(Boolean),
          link: `/blog/${post.pontoChave}`
        }));

        if (ativo) {
          setArtigos(artigosFormatados);
          setCategorias(categoriasBanco);
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.message || 'Não foi possível carregar os artigos.'
          );
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarBlog();

    return () => {
      ativo = false;
    };
  }, []);

  // Destaque: artigo mais recente + dois seguintes
  const [destaque, ...demais] = artigos;
  const laterais = demais.slice(0, 2);

  const artigosFiltrados = artigos.filter(
    (artigo) =>
      filtro === 'Todos' ||
      artigo.categorias.some(
        (categoria) => categoria.id === filtro
      )
  );

  return (
    <main className="blog-page">
      <PageMetadata
        title="Blog de Comércio Exterior e Geopolítica | Expand Jr."
        description="Artigos sobre relações internacionais, geopolítica, comércio exterior e tendências de mercado, escritos pela equipe da Expand Jr."
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />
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
                Comércio Exterior e Relações Internacionais
              </h1>

              <p className="blog-lead">
                Artigos práticos que abrangem{' '}
                <strong>
                  Relações Internacionais, Geopolítica e Comércio Exterior
                </strong>, como{' '}
                <strong>tendências de mercado</strong>,
                conceitos fundamentais e análises de
                conjuntura. Além de oferecer{' '}
                <strong>insights valiosos</strong>, como
                desafios da internacionalização e novidades do setor.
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
      {!carregando && !erro && destaque && (
        <section
          className="blog-section"
          aria-labelledby="titulo-destaque"
        >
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
              <Link
                to={destaque.link}
                className="destaque-principal"
              >
                <img src={destaque.imagem} alt="" />

                <div className="destaque-overlay" />

                <div className="destaque-conteudo">
                  <span className="chip">
                    {exibirCategorias(destaque)}
                  </span>

                  <h3>{destaque.titulo}</h3>
                  <p>{destaque.resumo}</p>

                  <span className="ler-artigo">
                    Ler artigo <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>

              {laterais.length > 0 && (
                <div className="destaque-laterais">
                  {laterais.map((artigo) => (
                    <Link
                      key={artigo.id}
                      to={artigo.link}
                      className="destaque-lateral"
                    >
                      <img src={artigo.imagem} alt="" />

                      <div className="destaque-lateral-texto">
                        <span className="chip">
                          {exibirCategorias(artigo)}
                        </span>

                        <h3>{artigo.titulo}</h3>

                        <time dateTime={artigo.dataISO}>
                          {artigo.data}
                        </time>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ===== ARTIGOS ===== */}
      <section
        className="blog-section blog-section--artigos"
        id="artigos"
        aria-labelledby="titulo-artigos"
      >
        <div className="blog-wrap">
          <div className="section-header">
            <h2 id="titulo-artigos">
              Todos os{' '}
              <span className="texto-colorido">artigos</span>
            </h2>
          </div>

          <div
            className="filtros"
            role="group"
            aria-label="Filtrar artigos por categoria"
          >
            <button
              type="button"
              className={`filtro-btn ${
                filtro === 'Todos' ? 'active' : ''
              }`}
              aria-pressed={filtro === 'Todos'}
              onClick={() => setFiltro('Todos')}
            >
              Todos
            </button>

            {categorias.map((categoria) => (
              <button
                key={categoria.id}
                type="button"
                className={`filtro-btn ${
                  filtro === categoria.id ? 'active' : ''
                }`}
                aria-pressed={filtro === categoria.id}
                onClick={() => setFiltro(categoria.id)}
              >
                {categoria.nome}
              </button>
            ))}
          </div>

          <div className="artigos-grid">
            {carregando ? (
              <p className="sem-artigo" role="status">
                Carregando artigos...
              </p>
            ) : erro ? (
              <p className="sem-artigo" role="alert">
                {erro}
              </p>
            ) : artigosFiltrados.length > 0 ? (
              artigosFiltrados.map((artigo, i) => (
                <Link
                  key={artigo.id}
                  to={artigo.link}
                  className="card-artigo"
                  style={{ '--i': i }}
                >
                  <div className="card-artigo-img">
                    <img
                      src={artigo.imagem}
                      alt=""
                      loading="lazy"
                    />
                  </div>

                  <div className="card-artigo-corpo">
                    <span className="chip">
                      {exibirCategorias(artigo)}
                    </span>

                    <h3>{artigo.titulo}</h3>
                    <p>{artigo.resumo}</p>

                    <div className="card-artigo-rodape">
                      <time dateTime={artigo.dataISO}>
                        {artigo.data}
                      </time>

                      <span className="ler-artigo">
                        Ler artigo{' '}
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="sem-artigo">
                Ainda não publicamos nenhum artigo por aqui.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Blog;