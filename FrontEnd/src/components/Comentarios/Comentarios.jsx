import { useEffect, useState } from 'react';
import {
  MessageCircle,
  UserRound,
  Pencil,
  Trash2,
  Send,
} from 'lucide-react';

import {
  loginComGoogle,
  logoutUsuario,
  observarAutenticacao,
  processarRetornoGoogle,
} from '../../services/UsuarioAuthService.js';

import {
  listarComentarios,
  criarComentario,
  editarComentario,
  excluirComentario,
} from '../../services/ComentariosService.js';

import './Comentarios.css';

function formatarData(data) {
  return new Date(data).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  });
}

function Avatar({ foto, nome }) {
  const [fotoFalhou, setFotoFalhou] = useState(null);
  const falhou = fotoFalhou === foto;

  return foto && !falhou ? (
    <img
      className="comentario-avatar"
      src={foto}
      alt={`Foto de ${nome}`}
      referrerPolicy="no-referrer"
      onError={() => setFotoFalhou(foto)}
    />
  ) : (
    <div className="comentario-avatar">
      <UserRound size={22} />
    </div>
  );
}

function Comentarios({ idPost }) {
  // Autenticação
  const [usuario, setUsuario] = useState(null);
  const [carregandoAuth, setCarregandoAuth] = useState(true);
  const [autenticando, setAutenticando] = useState(false);

  // Comentários
  const [comentarios, setComentarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [conteudo, setConteudo] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  // Edição
  const [editandoId, setEditandoId] = useState(null);
  const [conteudoEdicao, setConteudoEdicao] = useState('');

  // Exclusão
  const [comentarioParaExcluir, setComentarioParaExcluir] =
    useState(null);

  const [excluindoId, setExcluindoId] = useState(null);

  const idUsuario = usuario?.id;

  const ocupado =
    salvando || Boolean(excluindoId) || autenticando;

  const nomeUsuario =
    usuario?.user_metadata?.full_name ||
    usuario?.user_metadata?.name ||
    'Usuário';

  // Inicializar autenticação
  useEffect(() => {
    let ativo = true;

    const cancelarObservacao = observarAutenticacao(
      (usuarioAtual) => {
        if (ativo) {
          setUsuario(usuarioAtual);
        }
      }
    );

    async function inicializarAutenticacao() {
      try {
        await processarRetornoGoogle();
      } catch (error) {
        if (ativo) {
          setErro(
            error.message ||
            'Não foi possível concluir a autenticação.'
          );
        }
      } finally {
        if (ativo) {
          setCarregandoAuth(false);
        }
      }
    }

    inicializarAutenticacao();

    return () => {
      ativo = false;
      cancelarObservacao();
    };
  }, []);

  // Carregar comentários após autenticação
  useEffect(() => {
    let ativo = true;

    if (!idUsuario || !idPost) {
      queueMicrotask(() => {
        if (ativo) setCarregando(false);
      });
      return;
    }

    async function carregarComentarios() {
      setComentarios([]);
      setConteudo('');
      setEditandoId(null);
      setConteudoEdicao('');
      setComentarioParaExcluir(null);

      try {
        setCarregando(true);
        setErro('');

        const dados = await listarComentarios(idPost);

        if (ativo) {
          setComentarios(dados);
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.message ||
            'Não foi possível carregar os comentários.'
          );
        }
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
  }, [idPost, idUsuario]);

  // Fechar confirmação com Escape
  useEffect(() => {
    if (!comentarioParaExcluir) return;

    function handleEscape(event) {
      if (event.key === 'Escape' && !excluindoId) {
        setComentarioParaExcluir(null);
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [comentarioParaExcluir, excluindoId]);

  // Login
  async function handleLoginGoogle() {
    try {
      setAutenticando(true);
      setErro('');

      await loginComGoogle();
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível entrar com Google.'
      );

      setAutenticando(false);
    }
  }

  // Logout
  async function handleLogout() {
    try {
      setAutenticando(true);
      setErro('');

      await logoutUsuario();

      setUsuario(null);
      setComentarios([]);
      setConteudo('');
      setEditandoId(null);
      setConteudoEdicao('');
      setComentarioParaExcluir(null);
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível sair da conta.'
      );
    } finally {
      setAutenticando(false);
    }
  }

  // Publicar comentário
  async function handlePublicar(event) {
    event.preventDefault();

    if (!conteudo.trim() || ocupado) return;

    try {
      setSalvando(true);
      setErro('');

      const novoComentario = await criarComentario(
        idPost,
        conteudo
      );

      setComentarios((anteriores) => [
        novoComentario,
        ...anteriores,
      ]);

      setConteudo('');
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível publicar o comentário.'
      );
    } finally {
      setSalvando(false);
    }
  }

  // Iniciar edição
  function iniciarEdicao(comentario) {
    setErro('');
    setEditandoId(comentario.id);
    setConteudoEdicao(comentario.conteudo);
  }

  // Cancelar edição
  function cancelarEdicao() {
    setEditandoId(null);
    setConteudoEdicao('');
  }

  // Salvar edição
  async function handleSalvarEdicao(id) {
    if (!conteudoEdicao.trim() || ocupado) return;

    try {
      setSalvando(true);
      setErro('');

      const atualizado = await editarComentario(
        id,
        conteudoEdicao
      );

      setComentarios((anteriores) =>
        anteriores.map((comentario) =>
          comentario.id === id
            ? atualizado
            : comentario
        )
      );

      cancelarEdicao();
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível editar o comentário.'
      );
    } finally {
      setSalvando(false);
    }
  }

  // Confirmar exclusão
  async function handleExcluir() {
    if (!comentarioParaExcluir || ocupado) return;

    const id = comentarioParaExcluir.id;

    try {
      setExcluindoId(id);
      setErro('');

      await excluirComentario(id);

      setComentarios((anteriores) =>
        anteriores.filter(
          (comentario) => comentario.id !== id
        )
      );

      if (editandoId === id) {
        cancelarEdicao();
      }

      setComentarioParaExcluir(null);
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível excluir o comentário.'
      );

      setComentarioParaExcluir(null);
    } finally {
      setExcluindoId(null);
    }
  }

  return (
    <section
      className="artigo-comentarios"
      aria-labelledby="titulo-comentarios"
    >
      <h2 id="titulo-comentarios">
        <MessageCircle size={25} />

        Comentários

        {usuario && !carregando && (
          <span className="comentarios-contador">
            {comentarios.length}
          </span>
        )}
      </h2>

      {/* Carregamento da autenticação */}
      {carregandoAuth ? (
        <p className="comentarios-status" role="status">
          Verificando autenticação...
        </p>
      ) : !usuario ? (

        /* Visitante não autenticado */
        <div className="artigo-comentarios-login">

          <div className="artigo-comentarios-icone">
            <MessageCircle size={32} />
          </div>

          <h3>Participe da discussão</h3>

          <p>
            Entre com sua conta Google para visualizar
            os comentários e compartilhar sua opinião
            sobre este artigo.
          </p>

          <button
            type="button"
            className="artigo-google-btn"
            onClick={handleLoginGoogle}
            disabled={autenticando}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />

              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.76 7.18l7.73 6C44.42 38.03 46.98 31.85 46.98 24.55z"
              />

              <path
                fill="#FBBC05"
                d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56z"
              />

              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6C30.03 36.65 27.26 38.5 24 38.5c-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>

            {autenticando
              ? 'Conectando...'
              : 'Entrar com Google'}
          </button>
        </div>

      ) : (

        /* Usuário autenticado */
        <div className="comentarios-area">

          {/* Perfil */}
          <div className="artigo-usuario-perfil">

            <Avatar
              foto={usuario.user_metadata?.avatar_url}
              nome={nomeUsuario}
            />

            <div className="artigo-usuario-info">
              <strong>{nomeUsuario}</strong>
              <span>{usuario.email}</span>
            </div>

            <button
              type="button"
              className="artigo-logout-btn"
              onClick={handleLogout}
              disabled={ocupado}
            >
              {autenticando ? 'Saindo...' : 'Sair'}
            </button>

          </div>

          {/* Formulário */}
          <form
            className="comentarios-form"
            onSubmit={handlePublicar}
          >
            <label htmlFor="novo-comentario">
              Deixe seu comentário
            </label>

            <textarea
              id="novo-comentario"
              placeholder="Compartilhe sua opinião sobre este artigo..."
              value={conteudo}
              onChange={(event) =>
                setConteudo(event.target.value)
              }
              maxLength={2000}
              rows={4}
              disabled={ocupado}
              required
            />

            <div className="comentarios-form-rodape">

              <span className="comentarios-limite">
                {conteudo.length}/2000
              </span>

              <button
                type="submit"
                className="comentarios-publicar-btn"
                disabled={
                  ocupado ||
                  carregando ||
                  !conteudo.trim()
                }
              >
                <Send size={16} />

                {salvando && !editandoId
                  ? 'Publicando...'
                  : 'Publicar comentário'}
              </button>

            </div>
          </form>

          {/* Listagem */}
          <div className="comentarios-lista">

            {carregando ? (
              <p className="comentarios-status" role="status">
                Carregando comentários...
              </p>
            ) : comentarios.length === 0 ? (
              <div className="comentarios-vazio">

                <MessageCircle size={30} />

                <h3>Nenhum comentário ainda</h3>

                <p>
                  Seja a primeira pessoa a comentar
                  neste artigo!
                </p>

              </div>
            ) : (
              comentarios.map((comentario) => {
                const proprio =
                  comentario.idUsuario === usuario.id;

                const editando =
                  editandoId === comentario.id;

                return (
                  <article
                    key={comentario.id}
                    className="comentario-item"
                  >

                    <Avatar
                      foto={comentario.fotoUsuario}
                      nome={
                        comentario.nomeUsuario ||
                        'Usuário'
                      }
                    />

                    <div className="comentario-corpo">

                      <header className="comentario-header">

                        <strong>
                          {comentario.nomeUsuario ||
                            'Usuário'}
                        </strong>

                        {proprio && (
                          <span className="comentario-voce">
                            Você
                          </span>
                        )}

                        <time dateTime={comentario.data}>
                          {formatarData(comentario.data)}
                        </time>

                      </header>

                      {editando ? (
                        <div className="comentario-edicao">

                          <textarea
                            aria-label="Editar comentário"
                            value={conteudoEdicao}
                            onChange={(event) =>
                              setConteudoEdicao(
                                event.target.value
                              )
                            }
                            maxLength={2000}
                            rows={4}
                            disabled={ocupado}
                          />

                          <div className="comentarios-form-rodape">

                            <span className="comentarios-limite">
                              {conteudoEdicao.length}/2000
                            </span>

                            <div className="comentario-edicao-acoes">

                              <button
                                type="button"
                                className="comentarios-cancelar-btn"
                                onClick={cancelarEdicao}
                                disabled={ocupado}
                              >
                                Cancelar
                              </button>

                              <button
                                type="button"
                                className="comentarios-publicar-btn"
                                onClick={() =>
                                  handleSalvarEdicao(
                                    comentario.id
                                  )
                                }
                                disabled={
                                  ocupado ||
                                  !conteudoEdicao.trim()
                                }
                              >
                                {salvando
                                  ? 'Salvando...'
                                  : 'Salvar'}
                              </button>

                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="comentario-texto">
                          {comentario.conteudo}
                        </p>
                      )}

                      {/* Ações do próprio comentário */}
                      {proprio && !editando && (
                        <div className="comentario-acoes">

                          <button
                            type="button"
                            onClick={() =>
                              iniciarEdicao(comentario)
                            }
                            disabled={ocupado}
                          >
                            <Pencil size={15} />
                            Editar
                          </button>

                          <button
                            type="button"
                            className="comentario-excluir-btn"
                            onClick={() =>
                              setComentarioParaExcluir(
                                comentario
                              )
                            }
                            disabled={ocupado}
                          >
                            <Trash2 size={15} />
                            Excluir
                          </button>

                        </div>
                      )}

                    </div>
                  </article>
                );
              })
            )}

          </div>
        </div>
      )}

      {/* Mensagens de erro */}
      {erro && (
        <p className="artigo-auth-erro" role="alert">
          {erro}
        </p>
      )}

      {/* Modal de confirmação */}
      {comentarioParaExcluir && (
        <div
          className="comentarios-modal-overlay"
          onClick={() => {
            if (!excluindoId) {
              setComentarioParaExcluir(null);
            }
          }}
        >
          <div
            className="comentarios-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="comentarios-modal-titulo"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="comentarios-modal-icone">
              <Trash2 size={28} />
            </div>

            <h3 id="comentarios-modal-titulo">
              Excluir comentário?
            </h3>

            <p>
              Tem certeza de que deseja excluir este
              comentário? Essa ação não poderá ser desfeita.
            </p>

            <div className="comentarios-modal-acoes">

              <button
                type="button"
                className="comentarios-cancelar-btn"
                onClick={() =>
                  setComentarioParaExcluir(null)
                }
                disabled={Boolean(excluindoId)}
                autoFocus
              >
                Cancelar
              </button>

              <button
                type="button"
                className="comentarios-confirmar-btn"
                onClick={handleExcluir}
                disabled={Boolean(excluindoId)}
              >
                {excluindoId
                  ? 'Excluindo...'
                  : 'Excluir comentário'}
              </button>

            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Comentarios;