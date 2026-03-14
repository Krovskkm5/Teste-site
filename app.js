let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function addCarrinho(nome,preco){

carrinho.push({
nome,
preco
});

localStorage.setItem("carrinho",JSON.stringify(carrinho));

alert("Produto adicionado ao carrinho");

}
