import './Styles/Tema.css';
import './Styles/Solucoes.css';
import { useState } from "react";
import FundoAnimado from '../components/FundoAnimado/FundoAnimado';
import imagemTime from "../assets/solucoes-recorte.webp";
import cnpjIcon from "../assets/icons/cnpj.svg";
import cpfIcon from '../assets/icons/cpf.svg';
import brIcon from "../assets/icons/br.svg";
import globoIcon from "../assets/icons/globo.svg";
import imagem1 from '../assets/imagens/img1.jpg';
import imagem2 from '../assets/imagens/img2.jpg';
import imagem3 from '../assets/imagens/img3.jpg';
import imagem4 from '../assets/imagens/img4.jpg';
import imagem5 from '../assets/imagens/img5.jpg';
import imagem6 from '../assets/imagens/img6.png';
import imagem7 from '../assets/imagens/img7.png';
import imagem8 from '../assets/imagens/img8.png';
import imagem9 from '../assets/imagens/img9.jpg';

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
    titulo: 'Análise Burocrática',
    resumo: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    imagem: imagem1,
    link: '#',
  },
  {
    id: 2,
    categoria: 'CPF',
    alcance: 'Internacional',
    titulo: 'Análise Burocrática',
    resumo: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    imagem: imagem2,
    link: '#',
  },
  {
    id: 3,
    categoria: 'CNPJ',
    alcance: 'BR',
    titulo: 'Análise Burocrática',
    resumo: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    imagem: imagem3,
    link: '#',
  },
  {
    id: 4,
    categoria: 'CNPJ',
    alcance: 'Internacional',
    titulo: 'Análise Burocrática',
    resumo: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    imagem: imagem4,
    link: '#',
  },
  {
    id: 5,
    categoria: 'CPF',
    alcance: 'BR',
    titulo: 'Análise Burocrática',
    resumo: 'Pesquisa sobre o setor e a viabilidade de atuação da empresa em mercados estrangeiros.',
    imagem: imagem5,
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
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci corporis laudantium eligendi asperiores quaerat ipsa aspernatur, aliquid maiores accusamus iure ratione officia veritatis quas! Accusamus earum tenetur temporibus eligendi totam.
              </p>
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

              <a
                key={servico.id}
                href={servico.link}
                className="solucoes-card site-anima"
                style={{ '--i': i }}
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
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Solucoes;