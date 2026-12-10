import ExpandAzul from '../../../assets/expandJRLogoAzul 1.webp';
import './DiferenciaisSection.css';

const TITULO = 'Por que escolher a';

const DIFERENCIAIS = [
  {
    id: 1,
    titulo: 'Formação em Relações Internacionais aplicada',
    texto: 'Equipe formada por estudantes de RI da UFRJ, unindo teoria sólida à execução prática de consultoria.',
  },
  {
    id: 2,
    titulo: 'Análise estratégica com visão internacional',
    texto: 'Pesquisa, conjuntura e cenários globais transformados em estratégia alinhada à realidade do cliente.',
  },
  {
    id: 3,
    titulo: 'Transparência e compromisso técnico',
    texto: 'Atuação ética, processos claros e entregas responsáveis garantem confiança e segurança.',
  },
  {
    id: 4,
    titulo: 'Soluções acessíveis e abaixo do mercado',
    texto: 'Consultoria estratégica com preços mais acessíveis do que o mercado tradicional.',
  },
];

export default function DiferenciaisSection() {
  return (
    <section className="home-diferenciais" aria-labelledby="home-diferenciais-title">
      <h2 id="home-diferenciais-title" className="home-diferenciais-title">
        <span>{TITULO}</span>
        <img className="home-diferenciais-title-logo" src={ExpandAzul} alt="Expand Jr." />
        <span className="home-diferenciais-title-mark">?</span>
      </h2>

      <div className="home-diferenciais-band">
        <ul className="home-diferenciais-grid">
          {DIFERENCIAIS.map((item) => (
            <li key={item.id} className="home-diferenciais-item">
              <h3 className="home-diferenciais-item-title">{item.titulo}</h3>
              <p className="home-diferenciais-item-text">{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}