import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
import logo from '../assets/ExpandBranco.webp';
import './Styles/LoginStyles.css';

export default function RedefinirSenha() {
  const navigate = useNavigate();
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [sessaoValida, setSessaoValida] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessaoValida(Boolean(data.session));
    });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro('');
    setMensagem('');

    if (senha.length < 8) {
      setErro('A nova senha deve ter pelo menos 8 caracteres.');
      return;
    }

    if (senha !== confirmacao) {
      setErro('As senhas informadas não coincidem.');
      return;
    }

    setCarregando(true);

    try {
      const { error } = await supabase.auth.updateUser({ password: senha });
      if (error) throw error;

      setMensagem('Senha redefinida com sucesso.');
      setTimeout(() => navigate('/admin-login', { replace: true }), 1500);
    } catch (error) {
      setErro(error.message || 'Não foi possível redefinir a senha.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="container login-page">
      <div
        className="logo"
        role="img"
        aria-label="Logo da Expand Jr."
        style={{
          maskImage: `url(${logo})`,
          WebkitMaskImage: `url(${logo})`,
        }}
      />

      <h1>Nova senha</h1>
      <p>Informe uma nova senha para sua conta administrativa.</p>

      <form className="form-box" onSubmit={handleSubmit}>
        {!sessaoValida ? (
          <p role="alert" className="recuperacao-mensagem recuperacao-erro">
            O link é inválido ou expirou. Solicite uma nova recuperação.
          </p>
        ) : (
          <>
            <div className="input-group">
              <label htmlFor="nova-senha">Nova senha</label>
              <input
                id="nova-senha"
                type="password"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                autoComplete="new-password"
                required
              />

              <label htmlFor="confirmar-senha">Confirmar senha</label>
              <input
                id="confirmar-senha"
                type="password"
                value={confirmacao}
                onChange={(event) => setConfirmacao(event.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            {erro && <p role="alert" className="recuperacao-mensagem recuperacao-erro">{erro}</p>}
            {mensagem && <p role="status" className="recuperacao-mensagem">{mensagem}</p>}

            <button className="btn-primary" type="submit" disabled={carregando}>
              {carregando ? 'Salvando...' : 'Redefinir'}
            </button>
          </>
        )}
        <Link className="login-link" to="/admin-login">
          Voltar ao login
        </Link>
      </form>
    </div>
  );
}
