import comercio from "./cat-comercio.svg";
import cultura from "./cat-cultura.svg";
import geopolitica from "./cat-geopolitica.svg";
import noticias from "./cat-noticias.svg";

// "cor" é usada no selo e no link; "fundo" é o corpo do card
export const TEMAS = {
  'Comércio Exterior': { imagem: comercio, cor: '#0a6fb8', fundo: '#eaf5fd' },
  'Cultura e RI': { imagem: cultura, cor: '#a8521a', fundo: '#fdf1e7' },
  'Geopolítica': { imagem: geopolitica, cor: '#0b746a', fundo: '#e6f6f3' },
  'Notícias': { imagem: noticias, cor: '#6338bd', fundo: '#f1ecfc' },
};

export const temaDe = (categoria) => TEMAS[categoria] ?? TEMAS['Comércio Exterior'];
