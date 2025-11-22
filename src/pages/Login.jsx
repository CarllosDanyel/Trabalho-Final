import '../styles/BotaoVoltar.css';

function Login({ voltar }) {
  const fazerLogin = () => {
    alert('Login realizado!');
  };

  return (
    <div>
      <button className="btn-voltar" onClick={voltar}>← Voltar</button>
      <h1>👤 Fazer Login</h1>
      
      <div>
        <p>E-mail:</p>
        <input type="email" placeholder="Digite seu e-mail" />
      </div>
      
      <div>
        <p>Senha:</p>
        <input type="password" placeholder="Digite sua senha" />
      </div>
      
      <button onClick={fazerLogin}>Entrar</button>
      
      <p>Não tem conta? <a href="#">Cadastre-se</a></p>
    </div>
  );
}

export default Login;