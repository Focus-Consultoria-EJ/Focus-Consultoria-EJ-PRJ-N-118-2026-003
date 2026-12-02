import { useState } from 'react';
import { enviarContato } from '../services/ContatoService.js';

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
    <div className="container">
      <h1>ENTRE EM CONTATO</h1>

      <p>
        Conte um pouco sobre o seu desafio e retornaremos
        o mais breve possível.
      </p>

      <form className="form-box" onSubmit={handleSubmit}>

        <div className="input-group">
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

        <div className="input-group">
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

        <div className="input-group">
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

        <div className="input-group">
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

        <div className="input-group full">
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

        <p className="contato-aviso-obrigatorio full">
          <span className="campo-obrigatorio">*</span> Campos obrigatórios
        </p>

        {sucesso && (
          <div className="contato-sucesso full" role="status">
            {sucesso}
          </div>
        )}

        {erro && (
          <div className="contato-erro full" role="alert">
            {erro}
          </div>
        )}

        <button
          type="submit"
          className="btn-primary full"
          disabled={enviando}
        >
          {enviando ? 'Enviando mensagem...' : 'Enviar mensagem'}
        </button>

      </form>
    </div>
  );
}

export default Contato;
