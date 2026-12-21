import { useState } from 'react';
import { enviarContato } from '../services/ContatoService.js';
import FundoAnimado from '../components/FundoAnimado/FundoAnimado';
import fotoContato from '../assets/contato/contato-foto2.webp';
import PageMetadata from '../components/SEO/PageMetadata.jsx';

import './Styles/Tema.css';
import './Styles/ContatoStyles.css';

const formularioInicial = {
  nome: '',
  email: '',
  empresa: '',
  telefone: '',
  mensagem: '',
};

function Contato() {
  const [formulario, setFormulario] = useState(formularioInicial);
  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState('');
  const [erro, setErro] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormulario((atual) => ({
      ...atual,
      [name]: value,
    }));

    setSucesso('');
    setErro('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (enviando) return;

    setEnviando(true);
    setSucesso('');
    setErro('');

    try {
      await enviarContato(formulario);

      setSucesso(
        'Mensagem enviada com sucesso! Em breve nossa equipe entrará em contato.'
      );

      setFormulario(formularioInicial);
    } catch (error) {
      setErro(
        error.message || 'Não foi possível enviar a mensagem. Tente novamente.'
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="pagina-site contato-page">
      <PageMetadata
        title="Contato | Expand Jr. – Consultoria Internacional"
        description="Conte seu desafio para a Expand Jr. e descubra como levar seu negócio ao mercado internacional. Retornamos o mais breve possível."
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Contato', path: '/contato' },
        ]}
      />
      <FundoAnimado />

      <div className="site-wrap contato-layout">
        {/* ===== CHAMADA ===== */}
        <header className="site-painel contato-intro site-anima">
          <span className="site-eyebrow">Contato</span>
          <h1>
            Entre em <span className="site-realce">contato</span>
          </h1>

          <p className="site-lead">
            Conte um pouco sobre o seu desafio e retornaremos
            o mais breve possível.
          </p>
        </header>

        {/* ===== FORMULÁRIO (campos, ids, names e handlers inalterados) ===== */}
        <form className="contato-form site-anima" style={{ '--i': 2 }} onSubmit={handleSubmit}>

          <div className="contato-campo">
            <label htmlFor="contato-nome">
              Nome <span className="campo-obrigatorio">*</span>
            </label>

            <input
              id="contato-nome"
              name="nome"
              type="text"
              placeholder="Digite seu nome completo"
              value={formulario.nome}
              onChange={handleChange}
              maxLength={150}
              disabled={enviando}
              required
            />
          </div>

          <div className="contato-campo">
            <label htmlFor="contato-email">
              Email <span className="campo-obrigatorio">*</span>
            </label>

            <input
              id="contato-email"
              name="email"
              type="email"
              placeholder="nome@empresa.com"
              value={formulario.email}
              onChange={handleChange}
              maxLength={254}
              disabled={enviando}
              required
            />
          </div>

          <div className="contato-campo">
            <label htmlFor="contato-empresa">
              Empresa
            </label>

            <input
              id="contato-empresa"
              name="empresa"
              type="text"
              placeholder="Digite o nome da sua empresa"
              value={formulario.empresa}
              onChange={handleChange}
              maxLength={150}
              disabled={enviando}
            />
          </div>

          <div className="contato-campo">
            <label htmlFor="contato-telefone">
              Telefone <span className="campo-obrigatorio">*</span>
            </label>

            <input
              id="contato-telefone"
              name="telefone"
              type="tel"
              placeholder="(00) 00000-0000"
              value={formulario.telefone}
              onChange={handleChange}
              maxLength={30}
              disabled={enviando}
              required
            />
          </div>

          <div className="contato-campo contato-cheio">
            <label htmlFor="contato-mensagem">
              Mensagem <span className="campo-obrigatorio">*</span>
            </label>

            <textarea
              id="contato-mensagem"
              name="mensagem"
              rows={5}
              placeholder="Descreva brevemente o que você precisa"
              value={formulario.mensagem}
              onChange={handleChange}
              maxLength={5000}
              disabled={enviando}
              required
            />
          </div>

          <p className="contato-aviso-obrigatorio contato-cheio">
            <span className="campo-obrigatorio">*</span> Campos obrigatórios
          </p>

          {sucesso && (
            <div className="contato-sucesso contato-cheio" role="status">
              {sucesso}
            </div>
          )}

          {erro && (
            <div className="contato-erro contato-cheio" role="alert">
              {erro}
            </div>
          )}

          <button
            type="submit"
            className="site-botao contato-cheio"
            disabled={enviando}
          >
            {enviando ? 'Enviando mensagem...' : 'Enviar mensagem'}
          </button>

        </form>

        {/* ===== FOTO (recortada, sem fundo) ===== */}
        <img
          className="contato-foto site-anima"
          style={{ '--i': 3 }}
          src={fotoContato}
          alt="Membro da Expand Jr. sorrindo e segurando o panda, mascote da empresa"
          width="727"
          height="947"
          loading="lazy"
          decoding="async"
        />
      </div>
    </main>
  );
}

export default Contato;