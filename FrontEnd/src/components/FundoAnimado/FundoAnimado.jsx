// Fundo animado compartilhado (o mesmo do Blog). Os estilos ficam em pages/Styles/Tema.css
export default function FundoAnimado() {
  return (
    <div className="site-bg" aria-hidden="true">
      <div className="site-bg-fixo">
        <span className="site-blob site-blob-1" />
        <span className="site-blob site-blob-2" />
        <span className="site-blob site-blob-3" />
        <span className="site-blob site-blob-4" />
        <span className="site-grade" />
        <span className="site-anel site-anel-1" />
        <span className="site-anel site-anel-2" />
      </div>
    </div>
  );
}