import './Styles/Tema.css';
import './Styles/QuemSomos.css';
import FundoAnimado from '../components/FundoAnimado/FundoAnimado';
import ExpandAzul from "../assets/logos/ExpandAzul.webp";
import calendarIcon from "../assets/icons/calendar.svg";
import clockIcon from "../assets/icons/clock.svg";
import graduationIcon from "../assets/icons/graduationCap.svg";
import inspectionIcon from "../assets/icons/inspection.svg";
import groupIcon from "../assets/icons/group.svg";
import clipBoardIcon from "../assets/icons/clipboard.svg";
import fotoMariana from "../assets/cases/mariana.webp";
import fotoAndre from "../assets/cases/andre.webp";
import fotoEduardo from "../assets/cases/eduardo.webp";
import imagemQS from "../assets/imagens/fotoQS.webp";
import DepoimentoCard from '../components/DepoimentoCard/DepoimentoCard';
import PageMetadata from '../components/SEO/PageMetadata.jsx';

export const QuemSomos = () => {
  return (
    <main className="pagina-site quem-somos-page">
      <PageMetadata
        title="Quem Somos | Expand Jr. – Empresa Júnior de RI da UFRJ"
        description="Há mais de 10 anos, a Expand Jr. ajuda empresas brasileiras a se internacionalizar com rigor técnico e preços acessíveis. Conheça a equipe."
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Quem Somos', path: '/quem-somos' },
        ]}
      />
      <FundoAnimado />

      {/* ===== HERO ===== */}
      <header className="site-hero">
        <div className="site-wrap">
          <div className="site-painel quem-somos-hero site-anima">
            <div className="quem-somos-texto">
              <span className="site-eyebrow quem-somos-selo">
                Expand Jr. · UFRJ
              </span>
              <h1>
                Quem <span className="site-realce">somos</span>
              </h1>
              <p className="site-lead">
                Somos a Empresa Júnior de Relações Internacionais da UFRJ. Há mais de 10 anos ajudamos
                empresas brasileiras a expandir seus horizontes com estudos de mercado, planejamento
                logístico e análise burocrática — sempre com rigor técnico e preços acessíveis.
              </p>
            </div>

            <img src={imagemQS} alt="Integrante da Expand Jr." className="quem-somos-imagem" />
          </div>
        </div>
      </header>

      {/* ===== MVV ===== */}
      <section className="site-section mvv-section" aria-labelledby="mvv-titulo">
        <div className="site-wrap">
          <div className="mvv-painel">
            <h2 className="mvv-titulo" id="mvv-titulo">Nosso MVV</h2>

            <div className="mvv-layout">
              <div className="mvv-esquerda">
                
                <div className="card-mvv">
                  <h3>Missão</h3>
                  <p>Transformar oportunidades globais em soluções de impacto e excelência, capacitando futuros profissionais de Relações Internacionais e promovendo conexões que impulsionam mudanças positivas para clientes, membros e a sociedade, enquanto expandem horizontes e inspiram inovação.</p>
                </div>

                <div className="card-mvv">
                  <h3>Visão</h3>
                  <p>Ser a Empresa Júnior de Relações Internacionais referência no Brasil, com uma atuação consolidada por meio de processos eficientes e reconhecida por conectar pessoas e empresas ao mercado global com excelência, impacto social e formação de líderes empreendedores.</p>
                </div>
              </div>

              <div className="mvv-direita">
                <span className="valores-rotulo">Nossos valores</span>
                <div className="cards-grid-valores">
                  <div className="card-item-valores">
                    <h3>Compromisso</h3>
                    <p>Responsabilidade com clientes, prazos e a entrega de resultados.</p>
                  </div>
                  <div className="card-item-valores">
                    <h3>Propósito</h3>
                    <p>Cada projeto existe para gerar impacto real para clientes e sociedade.</p>
                  </div>
                  <div className="card-item-valores">
                    <h3>Expansão</h3>
                    <p>Ampliar os horizontes de clientes, membros e da própria empresa.</p>
                  </div>
                  <div className="card-item-valores">
                    <h3>Excelência</h3>
                    <p>Rigor técnico e qualidade em cada análise e entrega.</p>
                  </div>
                  <div className="card-item-valores">
                    <h3>Conexão</h3>
                    <p>Aproximar pessoas e empresas do mercado global.</p>
                  </div>
                  <div className="card-item-valores">
                    <h3>Desenvolvimento</h3>
                    <p>Formar membros e líderes empreendedores com aprendizado contínuo.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== POR QUE ESCOLHER ===== */}
      <section className="site-section porque-section" aria-labelledby="porque-titulo">
        <div className="site-wrap">
          <div className="porque-painel">
            <div className="porque-titulo-container">
              <h2 className="texto-pergunta" id="porque-titulo">Por que escolher a</h2>
              <img src={ExpandAzul} alt="Expand Jr." width="220" />
              <h2 className="interrogacao" aria-hidden="true">?</h2>
            </div>

            <div className="porque-escolher-content">
              <div className="cards-grid">
                <div className="card-item">
                  <h3>Formação em Relações Internacionais aplicada</h3>
                  <p>Equipe formada por estudantes de RI da UFRJ, unindo teoria sólida à execução prática de consultoria.</p>
                </div>

                <div className="card-item">
                  <h3>Análise estratégica com visão internacional</h3>
                  <p>Pesquisa, conjuntura e cenários globais transformados em estratégia alinhada à realidade do cliente.</p>
                </div>

                <div className="card-item">
                  <h3>Transparência e compromisso técnico</h3>
                  <p>Atuação ética, processos claros e entregas responsáveis garantem confiança e segurança.</p>
                </div>

                <div className="card-item">
                  <h3>Soluções acessíveis e abaixo do mercado</h3>
                  <p>Consultoria estratégica com preços mais acessíveis do que o mercado tradicional.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== RESULTADOS ===== */}
      <section className="site-section resultados-section" aria-labelledby="resultados-titulo">
        <div className="site-wrap">
          <div className="site-cabecalho">
            <h2 className="resultados-titulo" id="resultados-titulo">Resultados</h2>
          </div>

          <div className="resultados-grid">
            <div className="resultado-item">
              <img src={calendarIcon} alt="Anos no mercado" />
              <h3>+ 10</h3>
              <p>Anos no mercado</p>
            </div>

            <div className="resultado-item">
              <img src={clipBoardIcon} alt="Projetos realizados" />
              <h3>+ 80</h3>
              <p>Projetos realizados</p>
            </div>

            <div className="resultado-item">
              <img src={clockIcon} alt="Horas de pesquisa" />
              <h3>+ 1000</h3>
              <p>Horas de pesquisa</p>
            </div>

            <div className="resultado-item">
              <img src={inspectionIcon} alt="Satisfação dos clientes" />
              <h3>+ 90%</h3>
              <p>Satisfação dos clientes</p>
            </div>

            <div className="resultado-item">
              <img src={groupIcon} alt="Capacitações oferecidas para equipe" />
              <h3>+ 30</h3>
              <p>Capacitações oferecidas para equipe</p>
            </div>

            <div className="resultado-item">
              <img src={graduationIcon} alt="Estudantes impactados" />
              <h3>+ 300</h3>
              <p>Estudantes impactados</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CASES ===== */}
      <section className="site-section site-section--fim cases-sucesso-section" aria-labelledby="cases-titulo">
        <div className="site-wrap">
          <div className="site-cabecalho cases-sucesso-titulo">
            <h2 id="cases-titulo">Depoimentos</h2>
          </div>

          <div className="cases-sucesso-grid">
            <DepoimentoCard foto={fotoMariana} nome="Mariana Viotto" projeto="Projeto MAV">
              “A Expand Jr foi a primeira Empresa Júnior com quem trabalhei, e foi essencial para o
              desenvolvimento do projeto. Sem dúvidas alguma, <strong>eu recomendo a Expand, pois são
              totalmente eficazes e buscam realmente o resultado</strong>. Muito obrigada pela
              oportunidade e de terem aceito fazer parte do MAV.”
            </DepoimentoCard>

            <DepoimentoCard foto={fotoAndre} nome="André Farzat" projeto="Projeto Ed Company">
              “Com o desejo de expandir seu mercado, a empresa de consultoria de softwares ED Company
              solicitou para Expand Jr. um Estudo e Análise de Mercado, com foco no Canadá devido a uma
              experiência prévia de um funcionário da empresa. No entanto, ao longo do projeto a análise
              se estendeu para o Chile e o Peru. Foi a primeira vez que foi utilizado de forma direta à
              metodologia SCRUM e, ainda que tenha existido problemas com a efetividade da avaliação de
              risco, <strong>a Expand Jr. obteve um resultado de qualidade para a ED Company</strong>.”
            </DepoimentoCard>

            <DepoimentoCard foto={fotoEduardo} nome="Eduardo Komatsu" projeto="Projeto TQOON">
              “A equipe da Expand Jr. fez um trabalho excelente e super profissional. Obtiveram um
              resultado muito satisfatório em um assunto complexo e desafiador. <strong>Recomendo os
              serviços de grande qualidade com excelentes profissionais e preços bem
              competitivos</strong>. Certamente utilizarei novamente os serviços.”
            </DepoimentoCard>
          </div>
        </div>
      </section>
    </main>
  );
};