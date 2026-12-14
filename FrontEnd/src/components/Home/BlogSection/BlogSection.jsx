import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import servico1 from '../../../assets/imagens/img1.webp';

import {
  buscarPostMaisRecente,
} from '../../../services/BlogService.js';

import {
  obterUrlCapa,
} from '../../../services/PostsService.js';

import './BlogSection.css';

const TITULO_INICIO = 'Veja mais sobre';
const TITULO_REALCE = 'nosso Blog!';

export default function BlogSection() {
  const [artigo, setArtigo] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;

    async function carregarArtigo() {
      try {
        const post = await buscarPostMaisRecente();

        if (!ativo) return;

        setArtigo(post);

      } catch (error) {
        if (!ativo) return;

        setErro(
          error.message ||
          'Não foi possível carregar o artigo.'
        );

      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarArtigo();

    return () => {
      ativo = false;
    };
  }, []);

  const categorias = (artigo?.POST_CATEGORIA ?? [])
    .map((relacao) => relacao.CATEGORIA?.nome)
    .filter(Boolean);

  const imagem =
    obterUrlCapa(artigo?.capa) || servico1;

  return (
    <section
      className="home-blog"
      aria-labelledby="home-blog-title"
    >
      <div className="home-blog-container">

        <h2
          id="home-blog-title"
          className="home-blog-title"
        >
          {TITULO_INICIO}{' '}
          <span className="home-realce">
            {TITULO_REALCE}
          </span>
        </h2>

        {carregando ? (

          <div
            className="home-blog-feedback"
            role="status"
          >
            Carregando artigo mais recente...
          </div>

        ) : erro ? (

          <div
            className="home-blog-feedback"
            role="alert"
          >
            <p>{erro}</p>

            <Link
              to="/blog"
              className="home-blog-link"
            >
              Acessar Blog
            </Link>
          </div>

        ) : !artigo ? (

          <div className="home-blog-feedback">
            <p>
              Em breve, novos artigos estarão
              disponíveis em nosso Blog!
            </p>

            <Link
              to="/blog"
              className="home-blog-link"
            >
              Acessar Blog
            </Link>
          </div>

        ) : (

          <article className="home-blog-latest">

            <h3 className="home-blog-latest-label">
              Artigo mais recente
            </h3>

            <img
              className="home-blog-latest-image"
              src={imagem}
              alt={artigo.titulo}
              loading="lazy"
              onError={(event) => {
                if (
                  event.currentTarget.getAttribute('src')
                  !== servico1
                ) {
                  event.currentTarget.src = servico1;
                }
              }}
            />

            <Link
              className="home-blog-latest-title"
              to={`/blog/${encodeURIComponent(artigo.pontoChave)}`}
            >
              {artigo.titulo}
            </Link>

            <div className="home-blog-latest-footer">

              <div className="home-blog-tags">

                {categorias.length > 0 ? (

                  categorias.map((categoria, index) => (
                    <span
                      key={`${categoria}-${index}`}
                      className="home-blog-tag"
                    >
                      {categoria}
                    </span>
                  ))

                ) : (

                  <span className="home-blog-tag">
                    Sem categoria
                  </span>

                )}

              </div>

              <Link
                to={`/blog/${encodeURIComponent(artigo.pontoChave)}`}
                className="home-blog-link"
                aria-label={`Ler artigo: ${artigo.titulo}`}
              >
                Ler artigo
              </Link>

            </div>

          </article>

        )}

      </div>
    </section>
  );
}