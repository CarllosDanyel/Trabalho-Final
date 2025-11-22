import '../styles/Carrinho.css';
import '../styles/BotaoVoltar.css';

function Carrinho({ carrinho, atualizarQuantidade, removerCarrinho, total, setPaginaAtual, voltar }) {
  if (carrinho.length === 0) {
    return (
      <div className="carrinho-container">
        <button className="btn-voltar" onClick={voltar}>← Voltar</button>
        <h1>🛒 Meu Carrinho</h1>
        <div className="carrinho-vazio">
          <p>Seu carrinho está vazio</p>
          <button onClick={() => setPaginaAtual('produtos')}>Continuar Comprando</button>
        </div>
      </div>
    );
  }

  return (
    <div className="carrinho-container">
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>🛒 Meu Carrinho</h1>
      
      {carrinho.map(item => (
        <div key={item.id} className="carrinho-item">
          <h3>{item.emoji} {item.nome}</h3>
          <p>Preço unitário: R$ {item.preco.toFixed(2)}</p>
          
          <div className="item-quantidade">
            <span>Quantidade:</span>
            <button 
              className="quantidade-btn" 
              onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)}
            >
              -
            </button>
            <span>{item.quantidade}</span>
            <button 
              className="quantidade-btn" 
              onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)}
            >
              +
            </button>
          </div>
          
          <p className="item-subtotal">Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}</p>
          <button 
            className="btn-remover" 
            onClick={() => removerCarrinho(item.id)}
          >
            Remover
          </button>
        </div>
      ))}
      
      <div className="carrinho-resumo">
        <h2 className="carrinho-total">Total: R$ {total.toFixed(2)}</h2>
        <div className="carrinho-acoes">
          <button 
            className="btn-finalizar" 
            onClick={() => setPaginaAtual('checkout')}
          >
            Finalizar Compra
          </button>
          <button onClick={() => setPaginaAtual('produtos')}>Continuar Comprando</button>
        </div>
      </div>
    </div>
  );
}

export default Carrinho;