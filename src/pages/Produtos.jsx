import '../styles/Produtos.css';
import '../styles/BotaoVoltar.css';

function Produtos({ produtos, verDetalhes, adicionarCarrinho, voltar }) {
  return (
    <div className="produtos-container">
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1 className="produtos-title">Nossos Produtos</h1>
      
      <div className="produtos-grid">
        {produtos.map(produto => (
          <div key={produto.id} className="produto-card">
            <h3>{produto.emoji} {produto.nome}</h3>
            <p className="produto-preco">R$ {produto.preco.toFixed(2)}</p>
            <div className="produto-acoes">
              <button onClick={() => verDetalhes(produto)}>Ver Detalhes</button>
              <button onClick={() => adicionarCarrinho(produto)}>Comprar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Produtos;