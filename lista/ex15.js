let produtos = [
    { id: 1, nome: "Mouse", preco: 50 },
    { id: 2, nome: "Teclado", preco: 120 },
    { id: 3, nome: "Monitor", preco: 900 },
    { id: 4, nome: "Fone", preco: 150 },
    { id: 5, nome: "Webcam", preco: 80 }
];



//* a)
let produto = produtos.find(p => p.id === 3);

console.log(produto);


//* b)
let caros = produtos.filter(p => p.preco > 100);

console.log(caros);


//* c)
let nomes = produtos.map(p => p.nome);

console.log(nomes);


//* d)
produtos.forEach(p => {
    console.log(`ID: ${p.id} | Nome: ${p.nome} | Preço: R$${p.preco}`);
});