import HeroSection from '../components/Home/HeroSection/HeroSection';
import ServicesSection from '../components/Home/ServicesSection/ServicesSection';
import './Styles/PaginaInicial.css';

export default function PaginaInicial() {
  return (
    <div className="home-page">
      <HeroSection />
      <ServicesSection />
    </div>
  );
}