import './CategoriaTag.css';

const categorias = {
  cnpj: 'CNPJ',
  cpf: 'CPF',
  internacional: 'Internacional',
  nacional: 'Nacional',
};

export default function CategoriaTag({ tipo }) {
  const chave = tipo.toLowerCase();

  return (
    <span className={`categoria-tag categoria-tag--${chave}`}>
      {categorias[chave] ?? tipo}
    </span>
  );
}
