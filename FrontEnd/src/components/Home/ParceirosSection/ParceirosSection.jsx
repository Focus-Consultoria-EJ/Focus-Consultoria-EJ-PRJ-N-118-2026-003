import ExpandAzul from '../../../assets/logos/ExpandAzul.png';
import ExpandBranco from '../../../assets/logos/ExpandBranco.png';
import LogoNova from '../../../assets/logos/LogoNova.png';

import './ParceirosSection.css';

const TITULO_INICIO = 'Nossos';
const TITULO_REALCE = 'parceiros';

const PARCEIROS = [
  { id: 1, nome: 'Parceiro 1', logo: ExpandAzul },
  { id: 2, nome: 'Parceiro 2', logo: ExpandBranco },
  { id: 3, nome: 'Parceiro 3', logo: LogoNova },
  { id: 4, nome: 'Parceiro 4', logo: ExpandAzul },
  { id: 5, nome: 'Parceiro 5', logo: ExpandBranco },
  { id: 6, nome: 'Parceiro 6', logo: LogoNova },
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