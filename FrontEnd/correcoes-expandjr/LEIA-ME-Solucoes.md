# O que alterar no Solucoes.jsx

O arquivo não foi anexado; faça estas 3 trocas nele.

## 1. Imports
```jsx
import fotoSolucoes from '../assets/imagens/solucoes-recorte.webp';
import CategoriaTag from '../components/CategoriaTag/CategoriaTag';
```

## 2. Topo: foto dentro do mesmo card
Substitua o texto e a foto do topo por um único bloco (mantenha o seu parágrafo):
```jsx
<div className="site-painel solucoes-hero site-anima">
  <div className="solucoes-texto">
    <span className="site-eyebrow">Soluções</span>
    <h1>Nossos <span className="site-realce">serviços</span></h1>
    <p className="site-lead">SEU TEXTO AQUI</p>
  </div>
  <img src={fotoSolucoes} alt="Integrante da Expand Jr. com a bandeira" className="solucoes-imagem" />
</div>
```
Remova o `site-hero-grid` em volta, se houver.

## 3. Categorias nos cards
Troque as duas `<img>` dentro de `solucoes-icones` por:
```jsx
<div className="solucoes-icones">
  <CategoriaTag tipo="cnpj" />          {/* ou "cpf" */}
  <CategoriaTag tipo="internacional" /> {/* ou "nacional" */}
</div>
```
Se os cards vêm de um array, passe os valores do próprio item em `tipo`.
