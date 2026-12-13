import './DepoimentoCard.css';

/**
 * Cartão de depoimento: foto + nome/projeto + texto justificado.
 *
 * Props:
 *  - foto     (string)  caminho da imagem
 *  - nome     (string)
 *  - projeto  (string)
 *  - children (node)    texto do depoimento (pode ter <strong>)
 */
const DepoimentoCard = ({ foto, nome, projeto, children }) => {
  return (
    <figure className="depoimento-card">
      <div className="depoimento-pessoa">
        <img
          className="depoimento-foto"
          src={foto}
          alt={`Foto de ${nome}`}
          width="640"
          height="640"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          <strong className="depoimento-nome">{nome}</strong>
          <span className="depoimento-projeto">{projeto}</span>
        </figcaption>
      </div>

      <blockquote className="depoimento-texto" lang="pt-BR">
        {children}
      </blockquote>
    </figure>
  );
};

export default DepoimentoCard;