import { supabase } from '../lib/supabase.js';

export async function listarPostsPublicados() {
  const { data, error } = await supabase
    .from('POST')
    .select(`
      id,
      titulo,
      resumo,
      capa,
      pontoChave,
      dataPublicacao,
      POST_CATEGORIA (
        CATEGORIA (
          id,
          nome
        )
      )
    `)
    .eq('status', 'publicado')
    .order('dataPublicacao', { ascending: false });

  if (error) {
    console.error('Erro ao listar posts:', error);
    throw new Error('Não foi possível carregar os artigos.');
  }

  return data ?? [];
}

export async function buscarPostPublicado(slug) {
  const { data, error } = await supabase
    .from('POST')
    .select(`
      id,
      autor,
      titulo,
      resumo,
      conteudo,
      pontoChave,
      capa,
      dataPublicacao,
      dataEdicao,
      POST_CATEGORIA (
        CATEGORIA (
          id,
          nome
        )
      )
    `)
    .eq('pontoChave', slug)
    .eq('status', 'publicado')
    .maybeSingle();

  if (error) {
    console.error('Erro ao buscar post:', error);
    throw new Error('Não foi possível carregar o artigo.');
  }

  return data;
}

export async function buscarPostMaisRecente() {
  const { data, error } = await supabase
    .from('POST')
    .select(`
      id,
      titulo,
      capa,
      pontoChave,
      dataPublicacao,
      POST_CATEGORIA (
        CATEGORIA (
          id,
          nome
        )
      )
    `)
    .eq('status', 'publicado')
    .order('dataPublicacao', {
      ascending: false,
      nullsFirst: false,
    })
    .order('id', {
      ascending: false,
    })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(
      'Não foi possível carregar o artigo mais recente.'
    );
  }

  return data;
}