import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './ServicesSection.css';
import imagem1 from '../../../assets/imagens/img1.webp';
import imagem2 from '../../../assets/imagens/img2.webp';
import imagem3 from '../../../assets/imagens/img3.webp';
import imagem4 from '../../../assets/imagens/img4.webp';
import imagem6 from '../../../assets/imagens/img5.webp';
import imagem12 from '../../../assets/imagens/img6.webp';
import imagem7 from '../../../assets/imagens/img7.webp';
import imagem5 from '../../../assets/imagens/img8.webp';
import imagem9 from '../../../assets/imagens/img9.webp';
import imagem11 from '../../../assets/imagens/img10.webp';
import imagem10 from '../../../assets/imagens/img11.webp';
import imagem13 from '../../../assets/imagens/img12.webp';
import imagem8 from '../../../assets/imagens/img13.webp';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'serviços';
const ROTA_CONTATO = '/contato';

/* Quantos cards aparecem de acordo com a largura da tela
   (o CSS só lê o resultado pela variável --cols). */
const BREAKPOINT_3_CARDS = '(min-width: 1100px)';
const BREAKPOINT_2_CARDS = '(min-width: 700px)';

const SERVICOS = [
  {
    id: 1,
    titulo: 'Estudo e Análise de Mercado Internacional',
    descricao: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    categorias: ['internacional', 'cnpj'],
    imagem: imagem1,
  },
  {
    id: 2,
    titulo: 'Planejamento Logístico Nacional',
    descricao: 'Planejamento de transporte e distribuição de produtos dentro do território brasileiro.',
    categorias: ['nacional', 'cnpj'],
    imagem: imagem2,
  },
  {
    id: 3,
    titulo: 'Análise Burocrática',
    descricao:
      'Mapeamento e organização da documentação necessária para operações de importação e exportação, reduzindo riscos e erros no processo de internacionalização.',
    categorias: ['internacional', 'cnpj'],
    imagem: imagem3,
  },
  {
    id: 4,
    titulo: 'Planejamento Logístico Internacional',
    descricao: 'Estudo do fluxo de mercadorias para exportar ou importar produtos com eficiência e segurança.',
    categorias: ['internacional', 'cnpj'],
    imagem: imagem4,
  },
  {
    id: 5,
    titulo: 'Análise de Mercado Alvo Internacional',
    descricao: 'Identificação dos países mais promissores para inserção ou expansão do produto no exterior.',
    categorias: ['internacional', 'cnpj'],
    imagem: imagem5,
  },
  {
    id: 6,
    titulo: 'Análise de Mercado Alvo Nacional',
    descricao: 'Identificação dos estados mais estratégicos para crescimento da empresa no Brasil.',
    categorias: ['nacional', 'cnpj'],
    imagem: imagem6,
  },
  {
    id: 7,
    titulo: 'Dupla Nacionalidade Portuguesa',
    descricao: 'Orientação completa para reconhecimento da cidadania portuguesa conforme legislação vigente.',
    categorias: ['nacional', 'cpf'],
    imagem: imagem7,
  },
  {
    id: 8,
    titulo: 'Assessoria de Visto Americano',
    descricao: 'Acompanhamento no processo de solicitação do visto de turismo e negócios para os EUA.',
    categorias: ['nacional', 'cpf'],
    imagem: imagem8,
  },
  {
    id: 9,
    titulo: 'Assessoria de Passaporte Brasileiro',
    descricao: 'Suporte nas etapas de emissão do passaporte junto à Polícia Federal.',
    categorias: ['nacional', 'cpf'],
    imagem: imagem9,
  },
  {
    id: 10,
    titulo: 'Prospecção Nacional',
    descricao:
      'Identificação e contato com potenciais compradores e parceiros no Brasil para gerar novas oportunidades de negócio e fortalecer sua atuação no mercado nacional.',
    categorias: ['nacional', 'cnpj'],
    imagem: imagem10,
  },
  {
    id: 11,
    titulo: 'Prospecção Internacional',
    descricao:
      'Identificação e contato com potenciais compradores e parceiros no exterior para gerar oportunidades de negócio e expandir a atuação internacional.',
    categorias: ['internacional', 'cnpj'],
    imagem: imagem11,
  },
  {
    id: 12,
    titulo: 'Dupla Nacionalidade Italiana',
    descricao: 'Consulta para organização e orientação no processo de obtenção da cidadania italiana.',
    categorias: ['nacional', 'cpf'],
    imagem: imagem12,
  },
  {
    id: 13,
    titulo: 'Estudo e Análise de Mercado Nacional',
    descricao: 'Análise sobre o setor e o potencial de expansão da empresa dentro do mercado brasileiro.',
    categorias: ['nacional', 'cnpj'],
    imagem: imagem13,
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

function calcularColunas() {
  if (typeof window === 'undefined' || !window.matchMedia) return 3;
  if (window.matchMedia(BREAKPOINT_3_CARDS).matches) return 3;
  if (window.matchMedia(BREAKPOINT_2_CARDS).matches) return 2;
  return 1;
}

/* 3 cards no desktop, 2 no tablet, 1 no celular */
function useColunas() {
  const [colunas, setColunas] = useState(calcularColunas);

  useEffect(() => {
    const consultas = [window.matchMedia(BREAKPOINT_3_CARDS), window.matchMedia(BREAKPOINT_2_CARDS)];
    const atualizar = () => setColunas(calcularColunas());

    atualizar();
    consultas.forEach((c) => c.addEventListener('change', atualizar));
    return () => consultas.forEach((c) => c.removeEventListener('change', atualizar));
  }, []);

  return colunas;
}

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
  const [direcao, setDirecao] = useState('next');
  const colunas = useColunas();

  const itens = filtro ? SERVICOS.filter((s) => s.categorias.includes(filtro)) : SERVICOS;
  const total = itens.length;
  const quantidade = Math.min(colunas, total);
  const inicio = total > 0 ? indice % total : 0;
  const exibidos = Array.from({ length: quantidade }, (_, k) => itens[(inicio + k) % total]);
  const precisaNavegar = total > colunas;

  function mudarFiltro(valor) {
    // Clicar no filtro ativo de novo remove o filtro.
    setFiltro((atualFiltro) => (atualFiltro === valor ? null : valor));
    setIndice(0);
  }

  function anterior() {
    if (!precisaNavegar) return;
    setDirecao('prev');
    setIndice((i) => (i - 1 + total) % total);
  }

  function proximo() {
    if (!precisaNavegar) return;
    setDirecao('next');
    setIndice((i) => (i + 1) % total);
  }

  const primeiroVisivel = inicio + 1;
  const ultimoVisivel = ((inicio + quantidade - 1) % Math.max(total, 1)) + 1;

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
            aria-label="Serviços anteriores"
            onClick={anterior}
            disabled={!precisaNavegar}
          >
            <IconeSeta direcao="esquerda" />
          </button>

          <div
            key={`${filtro ?? 'todos'}-${indice}-${colunas}`}
            className={`home-servicos-stage home-servicos-stage-${direcao}`}
            style={{ '--cols': colunas }}
          >
            {exibidos.length > 0 ? (
              exibidos.map((servico) => (
                <article className="home-servicos-card" key={`${filtro ?? 'todos'}-${servico.id}`}>
                  <img className="home-servicos-card-image" src={servico.imagem} alt="" decoding="async" />

                  <div className="home-servicos-card-body">
                    <div className="home-servicos-card-top">
                      <h3 className="home-servicos-card-title">{servico.titulo}</h3>
                      <ul className="home-servicos-card-tags" aria-label="Categorias">
                        {servico.categorias.map((categoria) => (
                          <li key={categoria} className="home-servicos-card-tag" data-categoria={categoria}>
                            {ROTULO_CATEGORIA[categoria]}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="home-servicos-card-bottom">
                      <p className="home-servicos-card-text">{servico.descricao}</p>
                      <Link
                        className="home-servicos-card-link"
                        to={ROTA_CONTATO}
                        aria-label={`Fale conosco sobre ${servico.titulo}`}
                      >
                        Fale conosco
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <p className="home-servicos-empty">Nenhum serviço encontrado para este filtro.</p>
            )}
          </div>

          <button
            type="button"
            className="home-servicos-arrow home-servicos-arrow-next"
            aria-label="Próximos serviços"
            onClick={proximo}
            disabled={!precisaNavegar}
          >
            <IconeSeta direcao="direita" />
          </button>

          <p className="home-servicos-sr-only" aria-live="polite">
            {total > 0 ? `Mostrando serviços ${primeiroVisivel} a ${ultimoVisivel} de ${total}` : ''}
          </p>

          {precisaNavegar && (
            <div className="home-servicos-dots" aria-hidden="true">
              {itens.map((item, i) => (
                <span
                  key={item.id}
                  className={i === inicio ? 'home-servicos-dot home-servicos-dot-active' : 'home-servicos-dot'}
                />
              ))}
            </div>
          )}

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