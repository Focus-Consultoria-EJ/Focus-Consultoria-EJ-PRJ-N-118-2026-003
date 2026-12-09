import './DepoimentoCard.css';

export default function DepoimentoCard({ foto, nome, projeto, children }) {
  return (
    <article className="depoimento-card">
      <header className="depoimento-card__perfil">
        <img className="depoimento-card__foto" src={foto} alt={`Foto de ${nome}`} />
        <div>
          <h3 className="depoimento-card__nome">{nome}</h3>
          <p className="depoimento-card__projeto">{projeto}</p>
        </div>
      </header>

      <blockquote className="depoimento-card__texto">{children}</blockquote>
    </article>
  );
}
