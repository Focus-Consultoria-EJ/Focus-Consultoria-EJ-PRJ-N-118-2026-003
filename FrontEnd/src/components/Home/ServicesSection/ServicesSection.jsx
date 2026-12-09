import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ServicesSection.css';
import servico1 from '../../../assets/imagens/home/servico-1.jpg';
import servico2 from '../../../assets/imagens/home/servico-2.jpg';
import servico3 from '../../../assets/imagens/home/servico-3.jpg';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'serviços';
const ROTA_CONTATO = '/contato';

const SERVICOS = [
  {
    id: 1,
    titulo: 'Estudo e Análise de Mercado Internacional',
    descricao: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    categorias: ['internacional', 'cnpj'],
    imagem: servico1,
  },
  {
    id: 2,
    titulo: 'Planejamento Logístico Nacional',
    descricao: 'Planejamento de transporte e distribuição de produtos dentro do território brasileiro.',
    categorias: ['nacional', 'cpf'],
    imagem: servico2,
  },
  {
    id: 3,
    titulo: 'Análise Burocrática',
    descricao:
      'Mapeamento e organização da documentação necessária para operações de importação e exportação, reduzindo riscos e erros no processo de internacionalização.',
    categorias: ['internacional', 'cnpj'],
    imagem: servico3,
  },
];

const FILTROS = [
  { valor: 'internacional', rotulo: 'Internacional' },
  { valor: 'nacional', rotulo: 'Nacional' },
  { valor: 'cpf', rotulo: 'CPF' },
  { valor: 'cnpj', rotulo: 'CNPJ' },
];

const ROTULO_CATEGORIA = {
  internacional: 'Internacional',
  nacional: 'Nacional',
  cpf: 'CPF',
  cnpj: 'CNPJ',
};

function IconeSeta({ direcao }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServicesSection() {
  // null = sem filtro, mostra todos
  const [filtro, setFiltro] = useState(null);
  const [indice, setIndice] = useState(0);

  const itens = filtro ? SERVICOS.filter((s) => s.categorias.includes(filtro)) : SERVICOS;
  const total = itens.length;
  const atual = total > 0 ? itens[indice % total] : null;

  function mudarFiltro(valor) {
    // Clicar no filtro ativo de novo remove o filtro.
    setFiltro((atualFiltro) => (atualFiltro === valor ? null : valor));
    setIndice(0);
  }

  function anterior() {
    if (total === 0) return;
    setIndice((i) => (i - 1 + total) % total);
  }

  function proximo() {
    if (total === 0) return;
    setIndice((i) => (i + 1) % total);
  }

  return (
    <section className="home-servicos" aria-labelledby="home-servicos-title">
      <div className="home-servicos-container">
        <div className="home-servicos-header">
          <h2 id="home-servicos-title" className="home-servicos-title">
            {TITULO_INICIO} <span className="home-realce">{TITULO_REALCE}</span>
          </h2>
        </div>

        <div className="home-servicos-carousel">
          <button
            type="button"
            className="home-servicos-arrow home-servicos-arrow-prev"
            aria-label="Serviço anterior"
            onClick={anterior}
            disabled={total < 2}
          >
            <IconeSeta direcao="esquerda" />
          </button>

          <div className="home-servicos-stage">
            {atual ? (
              <article className="home-servicos-card" key={`${filtro ?? 'todos'}-${atual.id}`}>
                <img className="home-servicos-card-image" src={atual.imagem} alt="" decoding="async" />

                <div className="home-servicos-card-body">
                  <div className="home-servicos-card-top">
                    <h3 className="home-servicos-card-title">{atual.titulo}</h3>
                    <ul className="home-servicos-card-tags" aria-label="Categorias">
                      {atual.categorias.map((categoria) => (
                        <li key={categoria} className="home-servicos-card-tag" data-categoria={categoria}>
                          {ROTULO_CATEGORIA[categoria]}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="home-servicos-card-bottom">
                    <p className="home-servicos-card-text">{atual.descricao}</p>
                    <Link className="home-servicos-card-link" to={ROTA_CONTATO}>
                      Saiba mais
                    </Link>
                  </div>
                </div>
              </article>
            ) : (
              <p className="home-servicos-empty">Nenhum serviço encontrado para este filtro.</p>
            )}
          </div>

          <button
            type="button"
            className="home-servicos-arrow home-servicos-arrow-next"
            aria-label="Próximo serviço"
            onClick={proximo}
            disabled={total < 2}
          >
            <IconeSeta direcao="direita" />
          </button>

          <p className="home-servicos-sr-only" aria-live="polite">
            {total > 0 ? `Serviço ${(indice % total) + 1} de ${total}` : ''}
          </p>

          <div className="home-servicos-dots" aria-hidden="true">
            {itens.map((item, i) => (
              <span
                key={item.id}
                className={
                  i === indice % total ? 'home-servicos-dot home-servicos-dot-active' : 'home-servicos-dot'
                }
              />
            ))}
          </div>

          <div className="home-servicos-filters" role="group" aria-label="Filtrar serviços por categoria">
            {FILTROS.map((opcao) => (
              <button
                key={opcao.valor}
                type="button"
                className="home-servicos-filter-option"
                aria-pressed={filtro === opcao.valor}
                onClick={() => mudarFiltro(opcao.valor)}
              >
                {opcao.rotulo}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}