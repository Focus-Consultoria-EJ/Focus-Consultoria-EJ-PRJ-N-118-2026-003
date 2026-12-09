import Abraco from '../../../assets/logos/Abraco_logo.png';
import Aisec from '../../../assets/logos/AIESEC_logo.png';
import Anapri from '../../../assets/logos/anapri_logo.webp';
import Aveiro from '../../../assets/logos/aveiro_logo.png';
import BJ from '../../../assets/logos/brasil_junior.png';
import Empower from '../../../assets/logos/empower_logo.png';
import Faperj from '../../../assets/logos/logo_faperj.png';
import RioJunior from '../../../assets/logos/rioJunior_logo.png';
import Start from '../../../assets/logos/start_logo.webp';
import './ParceirosSection.css';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'parceiros';

const PARCEIROS = [

  { id: 1, nome: 'Parceiro 7', logo: Abraco },
  { id: 2, nome: 'Parceiro 8', logo: Aisec },
  { id: 3, nome: 'Parceiro 9', logo: Anapri },
  { id: 4, nome: 'Parceiro 10', logo: Aveiro },
  { id: 5, nome: 'Parceiro 11', logo: BJ },
  { id: 6, nome: 'Parceiro 12', logo: Empower },
  { id: 7, nome: 'Parceiro 13', logo: Faperj },
  { id: 8, nome: 'Parceiro 14', logo: RioJunior },
  { id: 9, nome: 'Parceiro 15', logo: Start },

];

export default function ParceirosSection() {
  const faixa = [...PARCEIROS, ...PARCEIROS];

  return (
    <section className="home-parceiros" aria-labelledby="home-parceiros-title">
      <h2 id="home-parceiros-title" className="home-parceiros-title">
        {TITULO_INICIO} <span className="home-realce">{TITULO_REALCE}</span>
      </h2>

      <div className="home-parceiros-band">
        <div className="home-parceiros-viewport">
          <ul className="home-parceiros-track">
            {faixa.map((parceiro, i) => {
              const duplicado = i >= PARCEIROS.length;
              return (
                <li
                  key={`${parceiro.id}-${i}`}
                  className="home-parceiros-item"
                  aria-hidden={duplicado ? 'true' : undefined}
                >
                  <img
                    className="home-parceiros-logo"
                    src={parceiro.logo}
                    alt={duplicado ? '' : parceiro.nome}
                    loading="lazy"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}