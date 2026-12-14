import { useState } from 'react';
import './CasesSection.css';
import fotoMariana from '../../../assets/cases/mariana.webp';
import fotoAndre from '../../../assets/cases/andre.webp';
import fotoEduardo from '../../../assets/cases/eduardo.webp';

const TITULO_INICIO = 'Depoimentos';
const TITULO_REALCE = '';

const DEPOIMENTOS = [
  {
    nome: 'Mariana Viotto',
    texto:
      '“A Expand Jr foi a primeira Empresa Júnior com quem trabalhei, e foi essencial para o desenvolvimento do projeto. Sem dúvidas alguma, eu recomendo a Expand, pois são totalmente eficazes e buscam realmente o resultado. Muito obrigada pela oportunidade e de terem aceito fazer parte do MAV.”',
    parteEmNegrito: 'eu recomendo a Expand, pois são totalmente eficazes e buscam realmente o resultado',
    foto: fotoMariana,
  },
  {
    nome: 'André Farzat',
    texto:
      '“Com o desejo de expandir seu mercado, a empresa de consultoria de softwares ED Company solicitou para Expand Jr. um Estudo e Análise de Mercado, com foco no Canadá devido a uma experiência prévia de um funcionário da empresa. No entanto, ao longo do projeto a análise se estendeu para o Chile e o Peru. Foi a primeira vez que foi utilizado de forma direta à metodologia SCRUM e, ainda que tenha existido problemas com a efetividade da avaliação de risco, a Expand Jr. obteve um resultado de qualidade para a ED Company.”',
    parteEmNegrito: 'a Expand Jr. obteve um resultado de qualidade para a ED Company',
    foto: fotoAndre,
  },
  {
    nome: 'Eduardo Komatsu',
    texto:
      '“A equipe da Expand Jr. fez um trabalho excelente e super profissional. Obtiveram um resultado muito satisfatório em um assunto complexo e desafiador. Recomendo os serviços de grande qualidade com excelentes profissionais e preços bem competitivos. Certamente utilizarei novamente os serviços.”',
    parteEmNegrito: 'Recomendo os serviços de grande qualidade com excelentes profissionais e preços bem competitivos',
    foto: fotoEduardo,
  }
];

function TextoComNegrito({ texto, parteEmNegrito }) {
  const posicao = parteEmNegrito ? texto.indexOf(parteEmNegrito) : -1;
  if (posicao === -1) return texto;
  return (
    <>
      {texto.slice(0, posicao)}
      <strong className="home-cases-strong">{parteEmNegrito}</strong>
      {texto.slice(posicao + parteEmNegrito.length)}
    </>
  );
}

function IconeChevron({ direcao }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CasesSection() {
  const [indice, setIndice] = useState(0);
  const total = DEPOIMENTOS.length;
  const atual = DEPOIMENTOS[indice];

  const anterior = () => setIndice((i) => (i - 1 + total) % total);
  const proximo = () => setIndice((i) => (i + 1) % total);

  return (
    <section className="home-cases" aria-labelledby="home-cases-title">
      <h2 id="home-cases-title" className="home-cases-title">
        {TITULO_INICIO} <span className="home-realce">{TITULO_REALCE}</span>
      </h2>

      <div className="home-cases-band">
        <div className="home-cases-carousel">
          <button
            type="button"
            className="home-cases-arrow home-cases-arrow-prev"
            aria-label="Depoimento anterior"
            onClick={anterior}
            disabled={total < 2}
          >
            <IconeChevron direcao="esquerda" />
          </button>

          <div className="home-cases-stage" aria-live="polite">
            <figure className="home-cases-slide" key={indice}>
              <p className="home-cases-sr-only">
                Depoimento {indice + 1} de {total}
              </p>
              <div className="home-cases-person">
                <img className="home-cases-photo" src={atual.foto} alt={`Foto de ${atual.nome}`} decoding="async" />
                <figcaption className="home-cases-name">{atual.nome}</figcaption>
              </div>
              <blockquote className="home-cases-quote">
                <p className="home-cases-text" lang="pt-BR">
                  <TextoComNegrito texto={atual.texto} parteEmNegrito={atual.parteEmNegrito} />
                </p>
              </blockquote>
            </figure>
          </div>

          <button
            type="button"
            className="home-cases-arrow home-cases-arrow-next"
            aria-label="Próximo depoimento"
            onClick={proximo}
            disabled={total < 2}
          >
            <IconeChevron direcao="direita" />
          </button>
        </div>
      </div>
    </section>
  );
}