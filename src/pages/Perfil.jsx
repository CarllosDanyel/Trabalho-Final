import '../styles/BotaoVoltar.css';

function Perfil({ voltar }) {
  const salvarDados = () => {
    alert('Dados salvos!');
  };

  return (
    <div>
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>👤 Meu Perfil</h1>
      
      <div>
        <h2>Meus Dados:</h2>
        <p>Nome:</p>
        <input type="text" defaultValue="João Silva" />
        
        <p>E-mail:</p>
        <input type="email" defaultValue="joao@email.com" />
        
        <p>Telefone:</p>
        <input type="tel" defaultValue="(11) 99999-9999" />
        
        <p>Endereço:</p>
        <input type="text" defaultValue="Rua das Flores, 123" />
        
        <button onClick={salvarDados}>Salvar Alterações</button>
      </div>
      
      <div>
        <h2>Meus Pedidos:</h2>
        
        <div>
          <p>Pedido #1 - 15/12/2024</p>
          <p>Total: R$ 336,30 - Status: Entregue</p>
        </div>
        
        <div>
          <p>Pedido #2 - 10/12/2024</p>
          <p>Total: R$ 189,90 - Status: Em trânsito</p>
        </div>
        
        <div>
          <p>Pedido #3 - 05/12/2024</p>
          <p>Total: R$ 456,80 - Status: Processando</p>
        </div>
      </div>
    </div>
  );
}

export default Perfil;