import { supabaseUsuario } from '../lib/supabaseUsuario.js';

function validarConteudo(conteudo) {
  const texto = conteudo.trim();

  if (!texto) {
    throw new Error('O comentário não pode estar vazio.');
  }

  if (texto.length > 2000) {
    throw new Error(
      'O comentário deve ter no máximo 2000 caracteres.'
    );
  }

  return texto;
}

// Listar comentários de um artigo
export async function listarComentarios(idPost) {
  const { data, error } = await supabaseUsuario
    .from('COMENTARIO')
    .select(`
      id,
      idPost,
      idUsuario,
      conteudo,
      data,
      nomeUsuario,
      fotoUsuario
    `)
    .eq('idPost', idPost)
    .order('data', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

// Criar comentário
export async function criarComentario(idPost, conteudo) {
  const texto = validarConteudo(conteudo);

  const { data, error } = await supabaseUsuario
    .from('COMENTARIO')
    .insert({
      idPost,
      conteudo: texto,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

// Editar comentário
export async function editarComentario(id, conteudo) {
  const texto = validarConteudo(conteudo);

  const { data, error } = await supabaseUsuario
    .from('COMENTARIO')
    .update({
      conteudo: texto,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

// Excluir comentário
export async function excluirComentario(id) {
  const { data, error } = await supabaseUsuario
    .from('COMENTARIO')
    .delete()
    .eq('id', id)
    .select('id')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}