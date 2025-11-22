import '../styles/Home.css';

function Home({ produtos, verDetalhes }) {
  return (
    <div className="home-container">
      <h1 className="home-title">🌱 Bem-vindo à AgroShop</h1>
      <p className="home-subtitle">Sua loja de produtos agrícolas</p>
      
      <div className="produtos-destaque">
        <h2>Produtos em Destaque</h2>
        
        <div className="produtos-grid">
          {produtos.slice(0, 3).map(produto => (
            <div key={produto.id} className="produto-card">
              <h3>{produto.emoji} {produto.nome}</h3>
              <p className="produto-preco">R$ {produto.preco.toFixed(2)}</p>
              <button onClick={() => verDetalhes(produto)}>Ver Detalhes</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;