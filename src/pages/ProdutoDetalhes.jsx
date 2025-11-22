import { useState } from 'react';
import '../styles/BotaoVoltar.css';

function ProdutoDetalhes({ produto, adicionarCarrinho, voltar }) {
  const [quantidade, setQuantidade] = useState(1);

  if (!produto) {
    return (
      <div>
        <button className="btn-voltar" onClick={voltar}>← Voltar</button>
        <h1>Produto não encontrado</h1>
      </div>
    );
  }

  const handleAdicionar = () => {
    adicionarCarrinho(produto, quantidade);
  };

  return (
    <div>
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>{produto.emoji} {produto.nome}</h1>
      <p style={{color: '#4CAF50', fontSize: '1.5rem', fontWeight: 'bold'}}>R$ {produto.preco.toFixed(2)}</p>
      <p>{produto.descricao}</p>
      
      <div style={{margin: '2rem 0'}}>
        <p>Quantidade:</p>
        <input 
          type="number" 
          value={quantidade} 
          min="1" 
          onChange={(e) => setQuantidade(parseInt(e.target.value))}
          style={{width: '80px', padding: '0.5rem'}}
        />
      </div>
      
      <button onClick={handleAdicionar} style={{padding: '1rem 2rem', fontSize: '1.1rem'}}>Adicionar ao Carrinho</button>
      
      <div style={{marginTop: '2rem'}}>
        <h3>Informações:</h3>
        <p>- Embalagem de 1 litro</p>
        <p>- Validade: 2 anos</p>
        <p>- Manter em local seco</p>
        <p>- Registro no MAPA</p>
      </div>
    </div>
  );
}

export default ProdutoDetalhes;