import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { solicitarRecuperacaoSenhaAdmin } from '../services/AdminAuthService.js';
import logo from '../assets/ExpandBranco.webp';
import './Styles/LoginStyles.css';

export default function RecuperarSenha() {
  const [params] = useSearchParams();
  const tipo = params.get('tipo') === 'admin' ? 'admin' : 'equipe';
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro('');
    setMensagem('');
    setCarregando(true);

    try {
      const resultado = await solicitarRecuperacaoSenhaAdmin(email);
      setMensagem(resultado);
    } catch (error) {
      setErro(error.message);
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

      <h1>Recuperar senha</h1>
      <p>
        {tipo === 'admin'
          ? 'Informe o e-mail da conta administrativa.'
          : 'Solicite a redefinição da senha compartilhada ao administrador da equipe.'}
      </p>

      <form className="form-box" onSubmit={handleSubmit}>
        {tipo === 'admin' ? (
          <div className="input-group">
            <label htmlFor="email-recuperacao">E-mail</label>
            <input
              id="email-recuperacao"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>
        ) : (
          <p role="status" className="recuperacao-info">
            Entre em contato com o administrador responsável para receber uma nova senha.
          </p>
        )}

        {erro && <p role="alert" className="recuperacao-mensagem recuperacao-erro">{erro}</p>}
        {mensagem && <p role="status" className="recuperacao-mensagem">{mensagem}</p>}

        {tipo === 'admin' && (
          <button className="btn-primary" type="submit" disabled={carregando}>
            {carregando ? 'Enviando...' : 'Enviar link'}
          </button>
        )}
        <Link className="login-link" to={tipo === 'admin' ? '/admin-login' : '/login'}>
          Voltar ao login
        </Link>
      </form>
    </div>
  );
}
