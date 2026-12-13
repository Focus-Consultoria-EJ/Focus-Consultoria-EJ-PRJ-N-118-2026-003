import './ResultadosSection.css';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'resultados';

function Icone({ children }) {
  return (
    <svg
      className="home-resultados-icon"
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

export default function ResultadosSection() {
  return (
    <section className="home-resultados" aria-labelledby="home-resultados-title">
      <div className="home-resultados-container">
        <h2 id="home-resultados-title" className="home-resultados-title">
          {TITULO_INICIO} <span className="home-realce">{TITULO_REALCE}</span>
        </h2>

        <ul className="home-resultados-grid">
          {RESULTADOS.map(({ id, numero, rotulo, Icone: IconeItem }) => (
            <li key={id} className="home-resultados-item">
              <IconeItem />
              <p className="home-resultados-number">{numero}</p>
              <p className="home-resultados-label">{rotulo}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}