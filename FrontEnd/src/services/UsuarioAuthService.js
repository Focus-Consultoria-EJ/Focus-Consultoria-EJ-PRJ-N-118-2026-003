import { supabaseUsuario } from '../lib/supabaseUsuario.js';

let processamentoOAuth = null;

export async function loginComGoogle() {
  const { data, error } =
    await supabaseUsuario.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo:
          window.location.origin + window.location.pathname,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export function processarRetornoGoogle() {
  if (processamentoOAuth) {
    return processamentoOAuth;
  }

  const url = new URL(window.location.href);
  const codigo = url.searchParams.get('code');

  if (!codigo) {
    return obterUsuario();
  }

  processamentoOAuth = (async () => {
    try {
      const { data, error } =
        await supabaseUsuario.auth.exchangeCodeForSession(codigo);

      if (error) {
        throw new Error(error.message);
      }

      return data.session?.user ?? null;
    } finally {
      url.searchParams.delete('code');

      window.history.replaceState(
        window.history.state,
        '',
        url.pathname + url.search + url.hash
      );
    }
  })();

  return processamentoOAuth;
}

export async function obterUsuario() {
  const { data, error } =
    await supabaseUsuario.auth.getSession();

  if (error) {
    throw new Error(error.message);
  }

  return data.session?.user ?? null;
}

export async function logoutUsuario() {
  const { error } =
    await supabaseUsuario.auth.signOut({
      scope: 'local',
    });

  if (error) {
    throw new Error(error.message);
  }
}

export function observarAutenticacao(callback) {
  const { data } =
    supabaseUsuario.auth.onAuthStateChange(
      (event, session) => {
        callback(session?.user ?? null);
      }
    );

  return () => {
    data.subscription.unsubscribe();
  };
}