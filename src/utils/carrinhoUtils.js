export const adicionarProdutoCarrinho = (carrinho, produto, quantidade = 1) => {
  const itemExistente = carrinho.find(item => item.id === produto.id);
  if (itemExistente) {
    return carrinho.map(item => 
      item.id === produto.id 
        ? { ...item, quantidade: item.quantidade + quantidade }
        : item
    );
  } else {
    return [...carrinho, { ...produto, quantidade }];
  }
};

export const removerProdutoCarrinho = (carrinho, id) => {
  return carrinho.filter(item => item.id !== id);
};

export const atualizarQuantidadeProduto = (carrinho, id, novaQuantidade) => {
  if (novaQuantidade === 0) {
    return removerProdutoCarrinho(carrinho, id);
  } else {
    return carrinho.map(item => 
      item.id === id ? { ...item, quantidade: novaQuantidade } : item
    );
  }
};

export const calcularTotalCarrinho = (carrinho) => {
  return carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
};