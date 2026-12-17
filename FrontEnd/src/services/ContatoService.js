
import { supabase } from '../lib/supabase.js';

export async function enviarContato({
  nome,
  email,
  empresa,
  telefone,
  mensagem,
}) {
  const { data, error } = await supabase.functions.invoke(
    'enviar-contato',
    {
      body: {
        nome,
        email,
        empresa,
        telefone,
        mensagem,
      },
    }
  );

  if (error) {
    let mensagemErro = 'Não foi possível enviar a mensagem.';

    try {
      const resposta = await error.context.json();
      mensagemErro = resposta.erro || mensagemErro;
    } catch {
      // Mantém a mensagem padrão quando não há resposta JSON.
    }

    throw new Error(mensagemErro);
  }

  if (!data?.sucesso) {
    throw new Error(
      data?.erro || 'Não foi possível enviar a mensagem.'
    );
  }

  return data;
}