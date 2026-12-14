import './Styles/Tema.css';
import './Styles/Solucoes.css';
import { useState } from "react";
import { Link } from 'react-router-dom';
import FundoAnimado from '../components/FundoAnimado/FundoAnimado';
import imagemTime from "../assets/solucoes-recorte.webp";
import cnpjIcon from "../assets/icons/cnpj.svg";
import cpfIcon from '../assets/icons/cpf.svg';
import brIcon from "../assets/icons/br.svg";
import globoIcon from "../assets/icons/globo.svg";
import PageMetadata from '../components/SEO/PageMetadata.jsx';
import imagem1 from '../assets/imagens/img1.webp';
import imagem2 from '../assets/imagens/img2.webp';
import imagem3 from '../assets/imagens/img3.webp';
import imagem4 from '../assets/imagens/img4.webp';
import imagem5 from '../assets/imagens/img5.webp';
import imagem9 from '../assets/imagens/img6.webp';
import imagem8 from '../assets/imagens/img7.webp';
import imagem6 from '../assets/imagens/img8.webp';
import imagem12 from '../assets/imagens/img9.webp';
import imagem13 from '../assets/imagens/img10.webp';
import imagem7 from '../assets/imagens/img11.webp';
import imagem11 from '../assets/imagens/img12.webp';
import imagem10 from '../assets/imagens/img13.webp';

const icones = {
  CNPJ: cnpjIcon,
  CPF: cpfIcon,
  BR: brIcon,
  Internacional: globoIcon,
};

const servicos = [
  {
    id: 1,
    categoria: 'CNPJ',
    alcance: 'Internacional',
    titulo: 'Estudo e Análise de Mercado Internacional',
    resumo: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    imagem: imagem1,
    link: '#',
  },
  {
    id: 2,
    categoria: 'CNPJ',
    alcance: 'BR',
    titulo: 'Estudo e Análise de Mercado Nacional',
    resumo: 'Análise sobre o setor e o potencial de expansão da empresa dentro do mercado brasileiro.',
    imagem: imagem2,
    link: '#',
  },
  {
    id: 3,
    categoria: 'CNPJ',
    alcance: 'Internacional',
    titulo: 'Planejamento Logístico Internacional',
    resumo: 'Estudo do fluxo de mercadorias para exportar ou importar produtos com eficiência e segurança.',
    imagem: imagem3,
    link: '#',
  },
  {
    id: 4,
    categoria: 'CNPJ',
    alcance: 'BR',
    titulo: 'Planejamento Logístico Nacional',
    resumo: 'Planejamento do transporte e distribuição de produtos dentro do território brasileiro.',
    imagem: imagem4,
    link: '#',
  },
  {
    id: 5,
    categoria: 'CNPJ',
    alcance: 'Internacional',
    titulo: 'Análise Burocrática',
    resumo: 'Mapeamento e organização da documentação necessária para operações de importação e exportação, reduzindo riscos e erros no processo de internacionalização.',
    imagem: imagem5,
    link: '#',
  },
  {
    id: 6,
    categoria: 'CNPJ',
    alcance: 'Internacional',
    titulo: 'Análise de Mercado Alvo Internacional',
    resumo: 'Identificação dos países mais promissores para inserção ou expansão do produto no exterior.',
    imagem: imagem6,
    link: '#',
  },
  {
    id: 7,
    categoria: 'CNPJ',
    alcance: 'BR',
    titulo: 'Análise de Mercado Alvo Nacional',
    resumo: 'Identificação dos estados mais estratégicos para crescimento da empresa no Brasil.',
    imagem: imagem7,
    link: '#',
  },
  {
    id: 8,
    categoria: 'CPF',
    alcance: 'BR',
    titulo: 'Dupla Nacionalidade Portuguesa',
    resumo: 'Orientação completa para reconhecimento da cidadania portuguesa conforme legislação vigente.',
    imagem: imagem8,
    link: '#',
  },
  {
    id: 9,
    categoria: 'CPF',
    alcance: 'BR',
    titulo: 'Dupla Nacionalidade Italiana',
    resumo: 'Consulta para organização e orientação no processo de obtenção da cidadania italiana.',
    imagem: imagem9,
    link: '#',
  },
  {
    id: 10,
    categoria: 'CPF',
    alcance: 'BR',
    titulo: 'Assessoria de Visto Americano',
    resumo: 'Acompanhamento no processo de solicitação do visto de turismo e negócios para os EUA.',
    imagem: imagem10,
    link: '#',
  },
  {
    id: 11,
    categoria: 'CPF',
    alcance: 'BR',
    titulo: 'Assessoria de Passaporte Brasileiro',
    resumo: 'Suporte nas etapas de emissão do passaporte junto à Polícia Federal.',
    imagem: imagem11,
    link: '#',
  },
  {
    id: 12,
    categoria: 'CNPJ',
    alcance: 'BR',
    titulo: 'Prospecção Nacional',
    resumo: 'Identificação e contato com potenciais compradores e parceiros no Brasil para gerar novas oportunidades de negócio e fortalecer sua atuação no mercado nacional.',
    imagem: imagem12,
    link: '#',
  },
  {
    id: 13,
    categoria: 'CNPJ',
    alcance: 'Internacional',
    titulo: 'Prospecção Internacional',
    resumo: 'Identificação e contato com potenciais compradores e parceiros no exterior para gerar oportunidades reais de negócio e expandir a atuação internacional.',
    imagem: imagem13,
    link: '#',
  },

];

function Solucoes () {
  const [filtro, setFiltro] = useState('Todos');

  const categorias = [
    'Todos', 'CNPJ', 'CPF'
  ];

  const servicosFiltrados = servicos
    .filter((servico) => filtro === 'Todos' || servico.categoria === filtro)

  return (
    <main className="pagina-site solucoes-page">
      <PageMetadata
        title="Serviços de Comércio Exterior e Mercado | Expand Jr."
        description="Estudo de mercado, planejamento logístico, análise burocrática, prospecção, cidadania e vistos: conheça os serviços da Expand Jr."
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Soluções', path: '/solucoes' },
        ]}
      />
      <FundoAnimado />

      {/* ===== HERO ===== */}
      <header className="site-hero">
        <div className="site-wrap">
          <div className="site-painel solucoes-hero site-anima">
            <div className="solucoes-texto">
              <span className="site-eyebrow">Soluções</span>
              <h1>
                Nossos <span className="site-realce">serviços</span>
              </h1>
              <p className="site-lead">
Conheça nossos serviços de consultoria em mercado nacional e internacional, logística, cidadania e vistos. Nossa equipe oferece orientações estratégicas e personalizadas para tornar seus projetos mais seguros, eficientes e bem-sucedidos.              </p>
            </div>

            <div className="site-hero-foto solucoes-foto">
              <img src={imagemTime} alt="Equipe da Expand Jr." />
            </div>
          </div>
        </div>
      </header>

      {/* ===== LISTA ===== */}
      <section className="site-section site-section--fim solucoes-lista-area" aria-label="Lista de serviços">
        <div className="site-wrap">
          <div className="select-buttons" role="group" aria-label="Filtrar serviços por categoria">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`selected-button ${filtro === cat ? 'active' : ''}`}
                aria-pressed={filtro === cat}
                onClick={() => setFiltro(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="solucoes-grid">
            {servicosFiltrados.map((servico, i) => (

              <Link
                key={servico.id}
                to="/contato"
                className="solucoes-card site-anima"
                style={{ '--i': i }}
                aria-label={`Fale com a equipe sobre ${servico.titulo}`}
              >
                <div className="solucoes-card-img">
                  <img src={servico.imagem} alt={servico.titulo} loading="lazy" />
                </div>

                <div className="solucoes-informacoes">
                  <div className="solucoes-card-cabecalho">
                    <h2>{servico.titulo}</h2>
                    <div className="solucoes-icones">
                      <img className="solucoes-icone-categoria" src={icones[servico.categoria]} alt={servico.categoria} title={servico.categoria} />
                      <img className="solucoes-icone-alcance" src={icones[servico.alcance]} alt={servico.alcance} title={servico.alcance} />
                    </div>
                  </div>
                  <p>{servico.resumo}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Solucoes;