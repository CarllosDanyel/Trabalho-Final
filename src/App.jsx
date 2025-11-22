import { useState } from 'react';
import Home from './pages/Home';
import Produtos from './pages/Produtos';
import ProdutoDetalhes from './pages/ProdutoDetalhes';
import Carrinho from './pages/Carrinho';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Perfil from './pages/Perfil';
import Contato from './pages/Contato';
import { produtos } from './data/produtos';
import { 
  adicionarProdutoCarrinho, 
  removerProdutoCarrinho, 
  atualizarQuantidadeProduto, 
  calcularTotalCarrinho 
} from './utils/carrinhoUtils';
import './App.css';
import './styles/Navbar.css';

function App() {
  const [paginaAtual, setPaginaAtual] = useState('home');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [carrinho, setCarrinho] = useState([]);

  const verDetalhes = (produto) => {
    setProdutoSelecionado(produto);
    setPaginaAtual('produto-detalhes');
  };

  const adicionarCarrinho = (produto, quantidade = 1) => {
    const novoCarrinho = adicionarProdutoCarrinho(carrinho, produto, quantidade);
    setCarrinho(novoCarrinho);
    alert(`${produto.nome} adicionado ao carrinho!`);
  };

  const removerCarrinho = (id) => {
    const novoCarrinho = removerProdutoCarrinho(carrinho, id);
    setCarrinho(novoCarrinho);
  };

  const atualizarQuantidade = (id, novaQuantidade) => {
    const novoCarrinho = atualizarQuantidadeProduto(carrinho, id, novaQuantidade);
    setCarrinho(novoCarrinho);
  };

  const totalCarrinho = calcularTotalCarrinho(carrinho);

  const voltar = () => {
    setPaginaAtual('home');
  };

  const mostrarPagina = () => {
    if (paginaAtual === 'home') return <Home produtos={produtos} verDetalhes={verDetalhes} />;
    if (paginaAtual === 'produtos') return <Produtos produtos={produtos} verDetalhes={verDetalhes} adicionarCarrinho={adicionarCarrinho} voltar={voltar} />;
    if (paginaAtual === 'produto-detalhes') return <ProdutoDetalhes produto={produtoSelecionado} adicionarCarrinho={adicionarCarrinho} voltar={voltar} />;
    if (paginaAtual === 'carrinho') return <Carrinho carrinho={carrinho} atualizarQuantidade={atualizarQuantidade} removerCarrinho={removerCarrinho} total={totalCarrinho} setPaginaAtual={setPaginaAtual} voltar={voltar} />;
    if (paginaAtual === 'checkout') return <Checkout total={totalCarrinho} voltar={voltar} />;
    if (paginaAtual === 'login') return <Login voltar={voltar} />;
    if (paginaAtual === 'cadastro') return <Cadastro voltar={voltar} />;
    if (paginaAtual === 'perfil') return <Perfil voltar={voltar} />;
    if (paginaAtual === 'contato') return <Contato voltar={voltar} />;
    return <Home produtos={produtos} verDetalhes={verDetalhes} />;
  };

  return (
    <div style={{width: '100vw', minHeight: '100vh'}}>
      {/* Menu de Navegação */}
      <nav className="navbar">
        <div className="navbar-container">
          <h2 className="navbar-logo">🌱 AgroShop</h2>
          
          <div className="navbar-menu">
            <button className="navbar-btn" onClick={() => setPaginaAtual('home')}>Início</button>
            <button className="navbar-btn" onClick={() => setPaginaAtual('produtos')}>Produtos</button>
            <button className="navbar-btn" onClick={() => setPaginaAtual('carrinho')}>🛒 Carrinho ({carrinho.length})</button>
            <button className="navbar-btn" onClick={() => setPaginaAtual('login')}>👤 Login</button>
            <button className="navbar-btn" onClick={() => setPaginaAtual('perfil')}>Perfil</button>
            <button className="navbar-btn" onClick={() => setPaginaAtual('contato')}>Contato</button>
          </div>
        </div>
      </nav>
      
      {/* Conteúdo da Página */}
      <div style={{padding: '2rem', width: '100%', maxWidth: '1200px', margin: '0 auto'}}>
        {mostrarPagina()}
      </div>
    </div>
  );
}

export default App;
