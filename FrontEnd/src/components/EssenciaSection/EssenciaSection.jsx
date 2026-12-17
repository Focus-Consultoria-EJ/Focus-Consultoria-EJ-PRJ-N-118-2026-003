import './EssenciaSection.css';

const MISSAO =
  'Transformar oportunidades globais em soluções de impacto e excelência, capacitando futuros profissionais de Relações Internacionais e promovendo conexões que impulsionam mudanças positivas para clientes, membros e a sociedade, enquanto expandem horizontes e inspiram inovação.';

const VISAO =
  'Ser a Empresa Júnior de Relações Internacionais referência no Brasil, com uma atuação consolidada por meio de processos eficientes e reconhecida por conectar pessoas e empresas ao mercado global com excelência, impacto social e formação de líderes empreendedores.';

const VALORES = [
  { titulo: 'Compromisso', texto: 'Responsabilidade com clientes, prazos e a entrega de resultados.' },
  { titulo: 'Propósito', texto: 'Cada projeto existe para gerar impacto real para clientes e sociedade.' },
  { titulo: 'Expansão', texto: 'Ampliar os horizontes de clientes, membros e da própria empresa.' },
  { titulo: 'Excelência', texto: 'Rigor técnico e qualidade em cada análise e entrega.' },
  { titulo: 'Conexão', texto: 'Aproximar pessoas e empresas do mercado global.' },
  { titulo: 'Desenvolvimento', texto: 'Formar membros e líderes empreendedores com aprendizado contínuo.' },
];

function Icone({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const IconeAlvo = () => (
  <Icone>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </Icone>
);

const IconeOlho = () => (
  <Icone>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Icone>
);

const IconeCoracao = () => (
  <Icone>
    <path d="M12 20s-7.5-4.6-9.3-9.2C1.5 7.6 3.4 4.5 6.6 4.5c2 0 3.6 1.1 5.4 3 1.8-1.9 3.4-3 5.4-3 3.2 0 5.1 3.1 3.9 6.3C19.5 15.4 12 20 12 20z" />
  </Icone>
);

const Check = () => (
  <svg className="essencia-check" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export default function EssenciaSection() {
  return (
    <section className="site-section essencia-section" aria-labelledby="essencia-titulo">
      <div className="site-wrap">
        <div className="essencia-painel">
          <header className="essencia-cabecalho">
            <span className="essencia-selo">Nossa essência</span>
            <h2 id="essencia-titulo">Missão, Visão e Valores</h2>
          </header>

          <div className="essencia-grid">
            <article className="essencia-card">
              <span className="essencia-icone"><IconeAlvo /></span>
              <h3>Missão</h3>
              <p>{MISSAO}</p>
            </article>

            <article className="essencia-card essencia-card--destaque">
              <span className="essencia-icone"><IconeOlho /></span>
              <h3>Visão</h3>
              <p>{VISAO}</p>
            </article>

            <article className="essencia-card">
              <span className="essencia-icone"><IconeCoracao /></span>
              <h3>Valores</h3>
              <ul className="essencia-valores">
                {VALORES.map((valor) => (
                  <li key={valor.titulo}>
                    <Check />
                    <span>
                      <strong>{valor.titulo}</strong>
                      <small>{valor.texto}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}