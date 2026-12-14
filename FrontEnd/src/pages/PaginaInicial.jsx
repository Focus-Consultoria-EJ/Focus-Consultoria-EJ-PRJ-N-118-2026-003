import HeroSection from '../components/Home/HeroSection/HeroSection';
import ServicesSection from '../components/Home/ServicesSection/ServicesSection';
import DiferenciaisSection from '../components/Home/DiferenciaisSection/DiferenciaisSection';
import ResultadosSection from '../components/Home/ResultadosSection/ResultadosSection';
import CasesSection from '../components/Home/CasesSection/CasesSection';
import CtaSection from '../components/Home/CtaSection/CtaSection';
import ParceirosSection from '../components/Home/ParceirosSection/ParceirosSection';
import BlogSection from '../components/Home/BlogSection/BlogSection';
import PageMetadata from '../components/SEO/PageMetadata.jsx';
import './Styles/Tema.css';
import FundoAnimado from '../components/FundoAnimado/FundoAnimado';
import './Styles/PaginaInicial.css';

export default function PaginaInicial() {
  return (
    <div className="home-page">
      <PageMetadata
        title="Expand Jr. | Consultoria Internacional e Comércio Exterior"
        description="Empresa Júnior de RI da UFRJ. Estudos de mercado, planejamento logístico e análise burocrática para exportar e expandir seu negócio no exterior."
        breadcrumbs={[{ name: 'Início', path: '/' }]}
      />
      <HeroSection />
      <ServicesSection />
      <DiferenciaisSection />
      <ResultadosSection />
      <CasesSection />
      <CtaSection />
      <ParceirosSection />
      <BlogSection />
    </div>
  );
}