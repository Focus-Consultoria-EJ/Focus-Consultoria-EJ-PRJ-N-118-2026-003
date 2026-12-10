import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  UserRound,
} from 'lucide-react';

import './Styles/BlogStyles.css';
import './Styles/ArtigoStyles.css';

import MarkdownPreview from '../components/MarkdownPreview/MarkdownPreview.jsx';
import Comentarios from '../components/Comentarios/Comentarios.jsx';

import { buscarPostPublicado } from '../services/BlogService.js';
import { obterUrlCapa } from '../services/PostsService.js';

import blogFeatured from '../assets/imagens/blog-featured.webp';
import PageMetadata from '../components/SEO/PageMetadata.jsx';

function formatarData(data) {
  if (!data) return '';

  return new Date(data).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Sao_Paulo',
  });
}

function Artigo() {
  const { slug } = useParams();

  // Estados do artigo
  const [post, setPost] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // Carregar artigo pelo slug
  useEffect(() => {
    let ativo = true;

    window.scrollTo(0, 0);

    async function carregarArtigo() {
      try {
        setCarregando(true);
        setErro('');
        setPost(null);

        const dados = await buscarPostPublicado(slug);

        if (ativo) {
          setPost(dados);
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.message ||
            'Não foi possível carregar o artigo.'
          );
        }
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
  }, [slug]);

  // Categorias vinculadas ao artigo
  const categorias = (post?.POST_CATEGORIA ?? [])
    .map((relacao) => relacao.CATEGORIA)
    .filter(Boolean);

  // URL da capa
  const imagem = obterUrlCapa(post?.capa) || blogFeatured;
  const artigoSchema = post
    ? {
        '@type': 'BlogPosting',
        headline: post.titulo,
        description: post.resumo,
        image: imagem,
        datePublished: post.dataPublicacao,
        dateModified: post.dataEdicao || post.dataPublicacao,
        author: {
          '@type': 'Person',
          name: post.autor || 'Expand Jr.',
        },
        mainEntityOfPage: typeof window === 'undefined'
          ? undefined
          : `${window.location.origin}${window.location.pathname}`,
      }
    : undefined;

  return (
    <main className="blog-page artigo-page">
      <PageMetadata
        title={post ? `${post.titulo} | Blog Expand Jr.` : 'Artigo não encontrado | Expand Jr.'}
        description={post?.resumo || 'Artigos sobre relações internacionais, geopolítica e comércio exterior.'}
        noindex={!carregando && !post}
        image={post ? imagem : blogFeatured}
        type={post ? 'article' : 'website'}
        publishedTime={post?.dataPublicacao}
        modifiedTime={post?.dataEdicao || post?.dataPublicacao}
        author={post?.autor || 'Expand Jr.'}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Blog', path: '/blog' },
          ...(post ? [{ name: post.titulo, path: `/blog/${slug}` }] : []),
        ]}
        schema={artigoSchema}
      />

      {/* Background reaproveitado do Blog */}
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

      <div className="blog-wrap artigo-wrap">

        {/* Voltar ao Blog */}
        <Link to="/blog" className="artigo-voltar">
          <ArrowLeft size={20} />
          Voltar ao Blog
        </Link>

        {/* Carregamento */}
        {carregando && (
          <p className="sem-artigo" role="status">
            Carregando artigo...
          </p>
        )}

        {/* Erro na consulta */}
        {!carregando && erro && (
          <p className="sem-artigo" role="alert">
            {erro}
          </p>
        )}

        {/* Artigo inexistente ou não publicado */}
        {!carregando && !erro && !post && (
          <div className="sem-artigo">
            <h2>Artigo não encontrado</h2>

            <p>
              Este artigo não existe ou não está disponível
              para visualização.
            </p>
          </div>
        )}

        {/* Artigo encontrado */}
        {!carregando && !erro && post && (
          <>
            <article className="artigo-card">

              <header className="artigo-header">

                {/* Categorias */}
                <div className="artigo-categorias">
                  {categorias.map((categoria) => (
                    <span
                      key={categoria.id}
                      className="chip"
                    >
                      {categoria.nome}
                    </span>
                  ))}
                </div>

                {/* Título */}
                <h1 className="artigo-titulo">
                  {post.titulo}
                </h1>

                {/* Autor e data */}
                <div className="artigo-metadados">

                  <span className="artigo-autor">
                    <UserRound size={17} />

                    {post.autor || 'Expand Jr.'}
                  </span>

                  {post.dataPublicacao && (
                    <time
                      className="artigo-data"
                      dateTime={post.dataPublicacao}
                    >
                      <CalendarDays size={17} />

                      {formatarData(post.dataPublicacao)}
                    </time>
                  )}

                </div>

                {/* Resumo */}
                {post.resumo && (
                  <p className="artigo-resumo">
                    {post.resumo}
                  </p>
                )}

              </header>

              {/* Capa */}
              <div className="artigo-capa">
                <img
                  src={imagem}
                  alt={`Capa do artigo: ${post.titulo}`}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Conteúdo em Markdown */}
              <div className="artigo-conteudo">
                <MarkdownPreview
                  key={`${post.id}-${post.dataEdicao ?? ''}`}
                  value={post.conteudo || ''}
                />
              </div>

              {/* Última atualização */}
              {post.dataEdicao && (
                <footer className="artigo-rodape">
                  Última atualização em{' '}
                  <time dateTime={post.dataEdicao}>
                    {formatarData(post.dataEdicao)}
                  </time>
                </footer>
              )}

            </article>

            {/* Componente de comentários */}
            <Comentarios
              key={post.id}
              idPost={post.id}
            />

          </>
        )}

      </div>
    </main>
  );
}

export default Artigo;