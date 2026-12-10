import { supabase } from '../lib/supabase.js';
import { obterTokenBlog } from './BlogAuthService.js';

async function executarAcaoModeracao(acao, dados = {}) {
  const token = obterTokenBlog();

  if (!token) {
    throw new Error(
      'Sessão do blog expirada. Faça login novamente.'
    );
  }

  const { data, error } = await supabase.functions.invoke(
    'gerenciar-comentarios',
    {
      body: {
        acao,
        ...dados,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (error) {
    const resposta = error.context;
    let mensagem;

    if (resposta && typeof resposta.json === 'function') {
      try {
        const json = await resposta.json();

        mensagem = json?.error || json?.message;
      } catch {
        // Utilizar a mensagem padrão do erro.
      }
    }

    throw new Error(
      mensagem ||
      error.message ||
      'Erro ao executar operação de moderação.'
    );
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data;
}

// Listar comentários de um post
export async function listarComentariosModeracao(idPost) {
  const resposta = await executarAcaoModeracao(
    'listar',
    { idPost }
  );

  return {
    post: resposta.post,
    comentarios: resposta.comentarios ?? [],
    total: resposta.total ?? 0,
  };
}

// Excluir comentário de um post
export async function excluirComentarioModeracao(idPost, id) {
  return executarAcaoModeracao(
    'excluir',
    { idPost, id }
  );
}