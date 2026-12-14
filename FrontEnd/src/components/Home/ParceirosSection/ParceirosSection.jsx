import Abraco from '../../../assets/logos/Abraco_logo.webp';
import Aisec from '../../../assets/logos/AIESEC_logo.webp';
import Anapri from '../../../assets/logos/anapri_logo.webp';
import Aveiro from '../../../assets/logos/aveiro_logo.webp';
import BJ from '../../../assets/logos/brasil_junior.webp';
import Empower from '../../../assets/logos/empower_logo.webp';
import Faperj from '../../../assets/logos/logo_faperj.webp';
import RioJunior from '../../../assets/logos/rioJunior_logo.webp';
import Start from '../../../assets/logos/start_logo.webp';
import './ParceirosSection.css';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'parceiros';

const PARCEIROS = [

  { id: 1, nome: 'Abraço', logo: Abraco },
  { id: 2, nome: 'AIESEC', logo: Aisec },
  { id: 3, nome: 'Anapri', logo: Anapri },
  { id: 4, nome: 'Aveiro', logo: Aveiro },
  { id: 5, nome: 'Brasil Júnior', logo: BJ },
  { id: 6, nome: 'Empower', logo: Empower },
  { id: 7, nome: 'FAPERJ', logo: Faperj },
  { id: 8, nome: 'Rio Júnior', logo: RioJunior },
  { id: 9, nome: 'Start', logo: Start },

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