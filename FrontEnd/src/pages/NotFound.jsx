import { Link } from 'react-router-dom';
import PageMetadata from '../components/SEO/PageMetadata.jsx';

export default function NotFound() {
  return (
    <main className="pagina-site site-404">
      <PageMetadata title="Página não encontrada | Expand Jr." noindex />
      <div className="site-wrap">
        <h1>Página não encontrada</h1>
        <p>O endereço acessado não existe ou foi removido.</p>
        <Link className="site-botao" to="/">Voltar ao início</Link>
      </div>
    </main>
  );
}
