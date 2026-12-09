import servico1 from '../../../assets/imagens/home/servico-1.jpg';
import { Link } from 'react-router-dom';
import './BlogSection.css';

const TITULO_INICIO = 'Veja mais sobre';
const TITULO_REALCE = 'nosso Blog!';

const IMAGENS = {
  artigo: servico1,
};

const ARTIGO_RECENTE = {
  rotulo: 'Artigo mais recente',
  titulo: 'O futuro do comércio exterior: Inteligência artificial e Comércio digital',
  categoria: 'COMÉRCIO EXTERIOR',
  imagem: servico1,
  link: '/blog',
  textoLink: 'Ler mais',
};

export default function BlogSection() {
  return (
    <section className="home-blog" aria-labelledby="home-blog-title">
      <div className="home-blog-container">
        <h2 id="home-blog-title" className="home-blog-title">
          {TITULO_INICIO} <span className="home-realce">{TITULO_REALCE}</span>
        </h2>

        <article className="home-blog-latest">
          <h3 className="home-blog-latest-label">{ARTIGO_RECENTE.rotulo}</h3>
          <img className="home-blog-latest-image" src={ARTIGO_RECENTE.imagem} alt={ARTIGO_RECENTE.titulo} />
          <p className="home-blog-latest-title">{ARTIGO_RECENTE.titulo}</p>
          <div className="home-blog-latest-footer">
            <span className="home-blog-tag">{ARTIGO_RECENTE.categoria}</span>
            <Link to={ARTIGO_RECENTE.link} className="home-blog-link">
              {ARTIGO_RECENTE.textoLink}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}