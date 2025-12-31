let pessoa = {
    nome: "Nicolas",
    idade: 26,
    altura: 1.95,
    estudante: true,
    sobrenome: undefined,
    cidade: null
}

let propriedades = Object.keys(pessoa)
let valores = Object.values(pessoa) 
console.log(propriedades)   // [ 'nome', 'idade', 'altura', 'estudante', 'sobrenome', 'cidade' ]
console.log(valores)        // [ 'Nicolas', 26, 1.95, true, undefined, null ]

console.log(pessoa);
