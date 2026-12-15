import { useState } from 'react';
import './CasesSection.css';
import fotoMariana from '../../../assets/cases/mariana.webp';
import fotoAndre from '../../../assets/cases/andre.webp';
import fotoEduardo from '../../../assets/cases/eduardo.webp';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'resultados';
const TITULO_FIM = 'e depoimentos';

/* ---------- ÍCONES DOS RESULTADOS ---------- */

function Icone({ children }) {
  return (
    <svg
      className="home-cases-stat-icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function IconeCalendario() {
  return (
    <Icone>
      <path d="M22 40H11a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v7" />
      <path d="M15 5v8M29 5v8M7 19h30" />
      <circle cx="34" cy="34" r="9" />
      <path d="M34 29v5l3 2" />
    </Icone>
  );
}

function IconeDocumento() {
  return (
    <Icone>
      <path d="M28 5H13a4 4 0 0 0-4 4v30a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V16z" />
      <path d="M28 5v11h11M17 25h14M17 32h14M17 18h4" />
    </Icone>
  );
}

function IconeCronometro() {
  return (
    <Icone>
      <circle cx="24" cy="27" r="16" />
      <path d="M20 5h8M24 27l5-6" />
    </Icone>
  );
}

function IconePrancheta() {
  return (
    <Icone>
      <rect x="10" y="8" width="28" height="35" rx="4" />
      <rect x="17" y="4" width="14" height="8" rx="2" />
      <path d="M18 27l4 4 8-8" />
    </Icone>
  );
}

function IconeLupa() {
  return (
    <Icone>
      <circle cx="21" cy="21" r="14" />
      <path d="M31 31l11 11M15 21l4 4 8-8" />
    </Icone>
  );
}

function IconeCapelo() {
  return (
    <Icone>
      <path d="M3 18l21-9 21 9-21 9z" />
      <path d="M12 22v10c0 3 5 6 12 6s12-3 12-6V22M45 18v10" />
    </Icone>
  );
}

const RESULTADOS = [
  { id: 'anos', numero: '+ 10', rotulo: 'Anos no mercado', Icone: IconeCalendario },
  { id: 'projetos', numero: '+ 80', rotulo: 'Projetos realizados', Icone: IconeDocumento },
  { id: 'horas', numero: '+ 1000', rotulo: 'Horas de pesquisa', Icone: IconeCronometro },
  { id: 'satisfacao', numero: '+ 90%', rotulo: 'Satisfação dos clientes', Icone: IconePrancheta },
  { id: 'capacitacoes', numero: '+ 30', rotulo: 'Capacitações oferecidas para equipe', Icone: IconeLupa },
  { id: 'estudantes', numero: '+ 300', rotulo: 'Estudantes impactados', Icone: IconeCapelo },
];

/* ---------- DEPOIMENTOS ---------- */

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
  },
];

/* "+ 10" → sinal de + em azul e número grande */
function Numero({ valor }) {
  const temMais = valor.startsWith('+');
  const resto = temMais ? valor.slice(1).trim() : valor;
  return (
    <p className="home-cases-stat-number">
      {temMais && <span className="home-cases-stat-plus">+</span>}
      {resto}
    </p>
  );
}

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
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        stroke="currentColor"
        strokeWidth="3.2"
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
      <div className="home-cases-container">
        <h2 id="home-cases-title" className="home-cases-title">
          {TITULO_INICIO} <span className="home-realce">{TITULO_REALCE}</span> {TITULO_FIM}
        </h2>

        <div className="home-cases-panel">
          {/* ===== RESULTADOS ===== */}
          <div className="home-cases-results">
            <h3 className="home-cases-label">Em números</h3>
            <ul className="home-cases-stats">
              {RESULTADOS.map(({ id, numero, rotulo, Icone: IconeItem }) => (
                <li key={id} className="home-cases-stat">
                  <IconeItem />
                  <Numero valor={numero} />
                  <p className="home-cases-stat-label">{rotulo}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== DEPOIMENTOS ===== */}
          <div className="home-cases-testimonials">
            <h3 className="home-cases-label">O que dizem sobre nós</h3>

            {/* todos os depoimentos ficam empilhados na mesma área: o painel
                mantém a altura do maior e não "pula" ao trocar */}
            <div className="home-cases-stage">
              {DEPOIMENTOS.map((item, i) => (
                <figure
                  key={item.nome}
                  className={i === indice ? 'home-cases-slide is-active' : 'home-cases-slide'}
                  aria-hidden={i !== indice}
                >
                  <div className="home-cases-person">
                    <img className="home-cases-photo" src={item.foto} alt={`Foto de ${item.nome}`} decoding="async" />
                    <figcaption className="home-cases-name">{item.nome}</figcaption>
                  </div>
                  <blockquote className="home-cases-quote">
                    <p className="home-cases-text" lang="pt-BR">
                      <TextoComNegrito texto={item.texto} parteEmNegrito={item.parteEmNegrito} />
                    </p>
                  </blockquote>
                </figure>
              ))}
            </div>

            <p className="home-cases-sr-only" aria-live="polite">
              Depoimento {indice + 1} de {total}, de {atual.nome}
            </p>

            <div className="home-cases-controls">
              <button
                type="button"
                className="home-cases-arrow"
                aria-label="Depoimento anterior"
                onClick={anterior}
                disabled={total < 2}
              >
                <IconeChevron direcao="esquerda" />
              </button>

              <div className="home-cases-dots">
                {DEPOIMENTOS.map((item, i) => (
                  <button
                    key={item.nome}
                    type="button"
                    className={i === indice ? 'home-cases-dot is-active' : 'home-cases-dot'}
                    aria-label={`Ver depoimento de ${item.nome}`}
                    aria-current={i === indice}
                    onClick={() => setIndice(i)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="home-cases-arrow"
                aria-label="Próximo depoimento"
                onClick={proximo}
                disabled={total < 2}
              >
                <IconeChevron direcao="direita" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}