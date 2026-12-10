import HeroSection from '../components/Home/HeroSection/HeroSection';
import ServicesSection from '../components/Home/ServicesSection/ServicesSection';
import DiferenciaisSection from '../components/Home/DiferenciaisSection/DiferenciaisSection';
import ResultadosSection from '../components/Home/ResultadosSection/ResultadosSection';
import CasesSection from '../components/Home/CasesSection/CasesSection';
import CtaSection from '../components/Home/CtaSection/CtaSection';
import ParceirosSection from '../components/Home/ParceirosSection/ParceirosSection';
import BlogSection from '../components/Home/BlogSection/BlogSection';
import './Styles/Tema.css';
import FundoAnimado from '../components/FundoAnimado/FundoAnimado';
import './Styles/PaginaInicial.css';

export default function PaginaInicial() {
  return (
    <div className="home-page">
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