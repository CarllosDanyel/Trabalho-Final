import '../styles/BotaoVoltar.css';

function Contato({ voltar }) {
  const enviarMensagem = () => {
    alert('Mensagem enviada!');
  };

  return (
    <div>
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>📞 Entre em Contato</h1>
      
      <div>
        <h2>Nossos Dados:</h2>
        <p>📍 Endereço: Rua das Plantas, 123 - São Paulo</p>
        <p>📞 Telefone: (11) 1234-5678</p>
        <p>✉️ E-mail: contato@agroshop.com</p>
      </div>
      
      <div>
        <h2>Envie uma Mensagem:</h2>
        
        <div>
          <p>Nome:</p>
          <input type="text" placeholder="Seu nome" />
        </div>
        
        <div>
          <p>E-mail:</p>
          <input type="email" placeholder="Seu e-mail" />
        </div>
        
        <div>
          <p>Mensagem:</p>
          <textarea placeholder="Escreva sua mensagem"></textarea>
        </div>
        
        <button onClick={enviarMensagem}>Enviar</button>
      </div>
    </div>
  );
}

export default Contato;