import '../styles/BotaoVoltar.css';

function Cadastro({ voltar }) {
  const criarConta = () => {
    alert('Conta criada com sucesso!');
  };

  return (
    <div>
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>✍️ Criar Conta</h1>
      
      <div>
        <p>Nome:</p>
        <input type="text" placeholder="Seu nome completo" />
      </div>
      
      <div>
        <p>E-mail:</p>
        <input type="email" placeholder="Seu e-mail" />
      </div>
      
      <div>
        <p>Telefone:</p>
        <input type="tel" placeholder="Seu telefone" />
      </div>
      
      <div>
        <p>Senha:</p>
        <input type="password" placeholder="Crie uma senha" />
      </div>
      
      <button onClick={criarConta}>Criar Conta</button>
      
      <p>Já tem conta? <a href="#">Faça login</a></p>
    </div>
  );
}

export default Cadastro;