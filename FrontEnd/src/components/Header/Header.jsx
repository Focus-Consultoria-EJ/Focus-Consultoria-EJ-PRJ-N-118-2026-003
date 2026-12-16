import './Header.css';

import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoExpand from '../../assets/ExpandBranco.webp';
import logoUfrj from '../../assets/UfrjBranco.webp';

export function Header({ transparente = false }) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 20);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  const solido = !transparente || rolou || menuAberto;

  return (
    <>
      <header className={`header ${solido ? 'header-solido' : 'header-transparente'}`}>
        <div className="header-container">
          <div className="header-marcas">
            <Link className="header-logo" to="/" aria-label="Expand Jr. - início" onClick={fecharMenu}>
              <img src={logoExpand} alt="Expand Jr." />
            </Link>

            <span className="header-marcas-divisor" aria-hidden="true" />

            <img
              className="header-ufrj"
              src={logoUfrj}
              alt="UFRJ - Universidade Federal do Rio de Janeiro"
              width="77"
              height="38"
            />
          </div>

          <button
            className="header-menu-toggle"
            type="button"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            aria-controls="header-navigation"
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <span /><span /><span />
          </button>

          <nav
            id="header-navigation"
            className={`header-nav${menuAberto ? ' header-nav-open' : ''}`}
            aria-label="Navegação principal"
          >
            <div className="header-links">
              <NavLink to="/" end onClick={fecharMenu}>Início</NavLink>
              <NavLink to="/quem-somos" onClick={fecharMenu}>Quem Somos</NavLink>
              <NavLink to="/solucoes" onClick={fecharMenu}>Soluções</NavLink>
              <NavLink to="/blog" onClick={fecharMenu}>Blog</NavLink>
            </div>
            <NavLink className="header-cta" to="/contato" onClick={fecharMenu}>Contato</NavLink>
          </nav>
        </div>
        <div className="header-line" />
      </header>

      {/* evita que o header fixo cubra o início das páginas sem transparência */}
      {!transparente && <div className="header-espaco" />}
    </>
  );
}