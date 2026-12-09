import './DepoimentoCard.css';

export default function DepoimentoCard({ foto, nome, projeto, children }) {
  return (
    <figure className="depoimento-card">
      <img className="depoimento-foto" src={foto} alt={`Foto de ${nome}`} />

      <blockquote className="depoimento-texto">
        <p>{children}</p>
      </blockquote>

      <figcaption className="depoimento-autor">
        <strong>{nome}</strong>
        <span>{projeto}</span>
      </figcaption>
    </figure>
  );
}
