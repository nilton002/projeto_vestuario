
/* aque fiz alguns exercios de logica de programacao/* 
/* Algoritmo: verificar se um número é par ou ímpar
 * 
 * Lógica:
 * - Um número é par se o resto da divisão por 2 for 0
 * - Caso contrário, ele é ímpar*/

function verificarParOuImpar(num){
  if(num % 2 === 0){
    return `o numero ${num} e PAR`
  }else{
    return`o numero ${num} e IMPAR`
  }
}
console.log(verificarParOuImpar(7))
console.log(verificarParOuImpar(10))

 /* Algoritmo: gerar a tabuada de um número
 * 
 * Lógica:
 * - Usar um laço (for) de 1 até 10
 * - Multiplicar o número pelo índice*/

 function tabuada(numero){
  console.log(`tabuada de ${numero}`)

  for( let i = 1; i<= 10; i++)
    console.log(`${numero} x ${i} = ${numero * i}`)
 }

tabuada(5)