import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  MessageCircle,
  Search,
  Trash2,
  UserRound,
} from 'lucide-react';

import './Styles/GeralPostStyles.css';
import './Styles/ModeracaoComentariosStyles.css';

import Sidebar from '../components/Sidebar/Sidebar';

import {
  listarComentariosModeracao,
  excluirComentarioModeracao,
} from '../services/ModeracaoComentariosService.js';

import {
  obterTokenBlog,
  logoutBlog,
} from '../services/BlogAuthService.js';

function formatarData(data) {
  if (!data) return '-';

  const dataFormatada = new Date(data);

  if (Number.isNaN(dataFormatada.getTime())) {
    return '-';
  }

  return dataFormatada.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  });
}

function normalizarStatus(status) {
  const valor = String(status || '').trim().toLowerCase();

  const statusMap = {
    publicado: 'Publicado',
    published: 'Publicado',
    agendado: 'Agendado',
    scheduled: 'Agendado',
    rascunho: 'Rascunho',
    draft: 'Rascunho',
  };

  return statusMap[valor] || status || 'Rascunho';
}

function sessaoInvalida(mensagem) {
  return (
    mensagem.includes('Sessão inválida') ||
    mensagem.includes('Sessão não encontrada') ||
    mensagem.includes('expirada')
  );
}

function Avatar({ foto, nome }) {
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    setFalhou(false);
  }, [foto]);

  return foto && !falhou ? (
    <img
      className="moderacao-avatar"
      src={foto}
      alt={`Foto de ${nome}`}
      referrerPolicy="no-referrer"
      onError={() => setFalhou(true)}
    />
  ) : (
    <div className="moderacao-avatar">
      <UserRound size={24} />
    </div>
  );
}

function ModeracaoComentarios() {
  const { id: idPost } = useParams();
  const navigate = useNavigate();

  // Dados do artigo e comentários
  const [post, setPost] = useState(null);
  const [comentarios, setComentarios] = useState([]);

  // Busca
  const [query, setQuery] = useState('');

  // Estados da página
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  // Exclusão
  const [comentarioParaExcluir, setComentarioParaExcluir] =
    useState(null);

  const [excluindoId, setExcluindoId] = useState(null);

  // Carregar artigo e comentários
  useEffect(() => {
    let ativo = true;

    async function carregarComentarios() {
      const token = obterTokenBlog();

      if (!token) {
        navigate('/login', { replace: true });
        return;
      }

      try {
        setCarregando(true);
        setErro('');
        setSucesso('');
        setPost(null);
        setComentarios([]);
        setQuery('');
        setComentarioParaExcluir(null);

        const dados = await listarComentariosModeracao(
          idPost
        );

        if (!ativo) return;

        setPost(dados.post);
        setComentarios(dados.comentarios ?? []);

      } catch (error) {
        if (!ativo) return;

        const mensagem =
          error.message ||
          'Não foi possível carregar os comentários.';

        if (sessaoInvalida(mensagem)) {
          logoutBlog();
          navigate('/login', { replace: true });
          return;
        }

        setErro(mensagem);

      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarComentarios();

    return () => {
      ativo = false;
    };
  }, [idPost, navigate]);

  // Filtrar comentários
  const comentariosFiltrados = useMemo(() => {
    const busca = query
      .trim()
      .toLocaleLowerCase('pt-BR');

    if (!busca) return comentarios;

    return comentarios.filter((comentario) => {
      const texto = `
        ${comentario.nomeUsuario || ''}
        ${comentario.conteudo || ''}
      `.toLocaleLowerCase('pt-BR');

      return texto.includes(busca);
    });
  }, [comentarios, query]);

  // Abrir modal
  function abrirModalExcluir(comentario) {
    if (excluindoId !== null) return;

    setErro('');
    setSucesso('');
    setComentarioParaExcluir(comentario);
  }

  // Fechar modal
  function fecharModalExcluir() {
    if (excluindoId !== null) return;

    setComentarioParaExcluir(null);
  }

  // Excluir comentário
  async function handleExcluir() {
    if (
      !comentarioParaExcluir ||
      excluindoId !== null
    ) {
      return;
    }

    const comentario = comentarioParaExcluir;

    try {
      setErro('');
      setSucesso('');
      setExcluindoId(comentario.id);

      await excluirComentarioModeracao(
        idPost,
        comentario.id
      );

      setComentarios((anteriores) =>
        anteriores.filter(
          (item) => item.id !== comentario.id
        )
      );

      setComentarioParaExcluir(null);

      setSucesso(
        'Comentário excluído com sucesso!'
      );

    } catch (error) {
      const mensagem =
        error.message ||
        'Não foi possível excluir o comentário.';

      if (sessaoInvalida(mensagem)) {
        logoutBlog();
        navigate('/login', { replace: true });
        return;
      }

      setErro(mensagem);
      setComentarioParaExcluir(null);

    } finally {
      setExcluindoId(null);
    }
  }

  // Fechar modal com Escape
  useEffect(() => {
    if (!comentarioParaExcluir) return;

    function handleKeyDown(event) {
      if (
        event.key === 'Escape' &&
        excluindoId === null
      ) {
        setComentarioParaExcluir(null);
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [comentarioParaExcluir, excluindoId]);

  // Remover mensagem de sucesso após 4 segundos
  useEffect(() => {
    if (!sucesso) return;

    const timeout = setTimeout(() => {
      setSucesso('');
    }, 4000);

    return () => clearTimeout(timeout);
  }, [sucesso]);

  const status = normalizarStatus(post?.status);

  return (
    <div className="posts-page moderacao-page">

      <Sidebar />

      <main className="content">

        <section
          className="posts-section"
          aria-labelledby="moderacao-titulo"
        >

          {/* Voltar */}
          <button
            type="button"
            className="moderacao-voltar"
            onClick={() => navigate('/geral-posts')}
            disabled={excluindoId !== null}
          >
            <ArrowLeft size={19} />
            Voltar aos posts
          </button>

          {/* Cabeçalho */}
          <header className="moderacao-header">
            <h1 id="moderacao-titulo">
              Moderação de comentários
            </h1>

            <p>
              Visualize e gerencie os comentários
              publicados neste artigo.
            </p>
          </header>

          {/* Mensagens */}
          {carregando && (
            <p
              className="moderacao-mensagem"
              role="status"
            >
              Carregando comentários...
            </p>
          )}

          {erro && (
            <p
              className="moderacao-erro"
              role="alert"
            >
              {erro}
            </p>
          )}

          {sucesso && (
            <p
              className="moderacao-sucesso"
              role="status"
            >
              {sucesso}
            </p>
          )}

          {!carregando && post && (
            <>

              {/* Informações do artigo */}
              <div className="moderacao-post-card">

                <div className="moderacao-post-info">

                  <span className="moderacao-post-label">
                    ARTIGO
                  </span>

                  <h2>{post.titulo}</h2>

                  <span
                    className={`status status-${status.toLocaleLowerCase('pt-BR')}`}
                  >
                    {status}
                  </span>

                </div>

                <div className="moderacao-contador">

                  <div className="moderacao-contador-icone">
                    <MessageCircle size={25} />
                  </div>

                  <div>
                    <strong>
                      {comentarios.length}
                    </strong>

                    <span>
                      {comentarios.length === 1
                        ? 'Comentário'
                        : 'Comentários'}
                    </span>
                  </div>

                </div>

              </div>

              {/* Busca */}
              <div className="moderacao-tools">

                <label className="search-field">

                  <span className="sr-only">
                    Pesquisar comentários
                  </span>

                  <Search
                    className="search-icon"
                    aria-hidden="true"
                  />

                  <input
                    type="search"
                    placeholder="Buscar por autor ou comentário..."
                    value={query}
                    onChange={(event) =>
                      setQuery(event.target.value)
                    }
                  />

                </label>

                <span className="moderacao-resultados">
                  {comentariosFiltrados.length} de{' '}
                  {comentarios.length} comentários
                </span>

              </div>

              {/* Listagem */}
              <div className="moderacao-lista">

                {comentariosFiltrados.length === 0 ? (

                  <div className="moderacao-vazio">

                    <MessageCircle size={36} />

                    <h3>
                      {query.trim()
                        ? 'Nenhum resultado encontrado'
                        : 'Nenhum comentário ainda'}
                    </h3>

                    <p>
                      {query.trim()
                        ? 'Tente pesquisar por outro nome ou conteúdo.'
                        : 'Este artigo ainda não possui comentários.'}
                    </p>

                  </div>

                ) : (

                  comentariosFiltrados.map(
                    (comentario) => (
                      <article
                        key={comentario.id}
                        className="moderacao-comentario"
                      >

                        <Avatar
                          foto={comentario.fotoUsuario}
                          nome={
                            comentario.nomeUsuario ||
                            'Usuário'
                          }
                        />

                        <div className="moderacao-comentario-corpo">

                          <header className="moderacao-comentario-header">

                            <strong>
                              {comentario.nomeUsuario ||
                                'Usuário'}
                            </strong>

                            <time dateTime={comentario.data}>
                              {formatarData(comentario.data)}
                            </time>

                          </header>

                          <p className="moderacao-comentario-texto">
                            {comentario.conteudo}
                          </p>

                          <div className="moderacao-comentario-acoes">

                            <button
                              type="button"
                              className="moderacao-excluir-btn"
                              onClick={() =>
                                abrirModalExcluir(comentario)
                              }
                              disabled={excluindoId !== null}
                            >
                              <Trash2 size={17} />

                              {excluindoId === comentario.id
                                ? 'Excluindo...'
                                : 'Excluir comentário'}
                            </button>

                          </div>

                        </div>

                      </article>
                    )
                  )

                )}

              </div>

            </>
          )}

        </section>

      </main>

      {/* Modal de confirmação */}
      {comentarioParaExcluir && (

        <div
          className="posts-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              excluindoId === null
            ) {
              fecharModalExcluir();
            }
          }}
        >

          <div
            className="posts-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="moderacao-modal-titulo"
            aria-describedby="moderacao-modal-descricao"
          >

            <div className="posts-modal-icon">
              <Trash2 size={26} />
            </div>

            <h2 id="moderacao-modal-titulo">
              Excluir comentário?
            </h2>

            <p id="moderacao-modal-descricao">
              Tem certeza que deseja excluir o
              comentário de{' '}
              <strong>
                {comentarioParaExcluir.nomeUsuario ||
                  'Usuário'}
              </strong>
              ?
            </p>

            <div className="moderacao-modal-previa">
              {comentarioParaExcluir.conteudo}
            </div>

            <p className="posts-modal-warning">
              Esta ação é permanente e não poderá
              ser desfeita.
            </p>

            <div className="posts-modal-actions">

              <button
                type="button"
                className="posts-modal-cancel"
                onClick={fecharModalExcluir}
                disabled={excluindoId !== null}
                autoFocus
              >
                Cancelar
              </button>

              <button
                type="button"
                className="posts-modal-confirm"
                onClick={handleExcluir}
                disabled={excluindoId !== null}
              >
                {excluindoId !== null
                  ? 'Excluindo...'
                  : 'Sim, excluir'}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ModeracaoComentarios;