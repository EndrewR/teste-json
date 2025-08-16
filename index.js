let invoice = {
	nome: "usuario",
    idade: 23,
    produtos: {
    	0:["mouse", 79.90],
        1:["teclado", 120.00],
        2:["monitor", 799.99]
	}
}

generateInvoice(invoice)

function generateInvoice(invoice){
	console.log(`Nome: ${invoice.nome}`),
    console.log(`Idade: ${invoice.idade}`)
    
    for(let index in invoice.produtos){
    	let [produtoNome, produtoPreco] = invoice.produtos[index]
        console.log(`- ${produtoNome}: R$ ${produtoPreco}`)
    }
}

let listaParaAmigo = JSON.stringify(invoice);
console.log(listaParaAmigo)