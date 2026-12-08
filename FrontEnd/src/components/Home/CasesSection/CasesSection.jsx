import marianaViotto from '../../../assets/imagens/clientes/mariana-viotto.jpg';
import { useState } from 'react';
import './CasesSection.css';

const TITULO = 'Cases de Sucesso!';

const IMAGENS = {
  mariana: marianaViotto,
};

const DEPOIMENTOS = [
  {
    nome: 'Mariana Viotto',
    texto:
      '“A Expand Jr foi a primeira Empresa Júnior com quem trabalhei, e foi essencial para o desenvolvimento do projeto. Sem dúvidas alguma, eu recomendo a Expand, pois são totalmente eficazes e buscam realmente o resultado. Muito obrigada pela oportunidade e de terem aceito fazer parte do MAV.” – Projeto MAV',
    parteEmNegrito: 'eu recomendo a Expand, pois são totalmente eficazes e buscam realmente o resultado',
    foto: marianaViotto,
  },
  {
    nome: 'Carlos Mendes',
    texto:
      '“O estudo de mercado entregue pela Expand Jr foi decisivo para escolhermos o primeiro país de destino. Profissionalismo e clareza do início ao fim, com um custo muito abaixo do que encontramos no mercado.” – Exportação de Café Especial',
    parteEmNegrito: 'Profissionalismo e clareza do início ao fim',
    foto: marianaViotto,
  },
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
        {TITULO}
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
                <img className="home-cases-photo" src={atual.foto} alt="" decoding="async" />  
                <figcaption className="home-cases-name">{atual.nome}</figcaption>
              </div>
              <blockquote className="home-cases-quote">
                <p className="home-cases-text">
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
