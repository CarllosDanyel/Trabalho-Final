import '../styles/BotaoVoltar.css';

function Checkout({ total, voltar }) {
  const frete = 25.00;
  const totalFinal = total + frete;

  const finalizarPedido = () => {
    alert('Pedido finalizado com sucesso!');
  };

  return (
    <div>
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>💳 Finalizar Compra</h1>
      
      <div style={{marginBottom: '2rem'}}>
        <h2>Seus Dados:</h2>
        <p>Nome:</p>
        <input type="text" placeholder="Seu nome completo" />
        
        <p>E-mail:</p>
        <input type="email" placeholder="Seu e-mail" />
        
        <p>Endereço:</p>
        <input type="text" placeholder="Seu endereço completo" />
        
        <p>Telefone:</p>
        <input type="tel" placeholder="Seu telefone" />
      </div>
      
      <div style={{marginBottom: '2rem'}}>
        <h2>Forma de Pagamento:</h2>
        <label><input type="radio" name="pagamento" /> Cartão de Crédito</label><br />
        <label><input type="radio" name="pagamento" /> PIX</label><br />
        <label><input type="radio" name="pagamento" /> Boleto</label>
      </div>
      
      <div style={{backgroundColor: '#f5f5f5', padding: '1rem', borderRadius: '8px', marginBottom: '2rem'}}>
        <h2>Resumo do Pedido:</h2>
        <p>Subtotal: R$ {total.toFixed(2)}</p>
        <p>Frete: R$ {frete.toFixed(2)}</p>
        <p style={{fontSize: '1.2rem', fontWeight: 'bold'}}>Total: R$ {totalFinal.toFixed(2)}</p>
      </div>
      
      <button onClick={finalizarPedido} style={{padding: '1rem 2rem', fontSize: '1.1rem'}}>Finalizar Pedido</button>
    </div>
  );
}

export default Checkout;