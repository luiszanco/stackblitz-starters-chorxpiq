// ==========================================
// 1. OPERADORES ARITMÉTICOS
// ==========================================

let num1 = 15;
let num2 = 25;
console.log(`Soma: A soma de ${num1} e ${num2} é: ${num1 + num2}`);

let subtracao = 50 - 25;
console.log(`Subtração: O resultado de 50 - 25 é: ${subtracao}`);

let mult1 = 8,
  mult2 = 7;
console.log(
  `Multiplicação: O produto de ${mult1} * ${mult2} é: ${mult1 * mult2}`
);

let divisao = 100 / 4;
console.log(`Divisão: O quociente de 100 / 4 é: ${divisao}`);

// ==========================================
// 2. OPERADORES DE COMPARAÇÃO (RELACIONAIS)
// ==========================================

console.log(`Igualdade: 10 é igual a 10? ${10 == 10}`);

let nomeA = 'João',
  nomeB = 'Maria';
console.log(
  `Diferença: "${nomeA}" é diferente de "${nomeB}"? ${nomeA != nomeB}`
);

console.log(`Menor que: 5 é menor que 10? ${5 < 10}`);

let preco = 60;
console.log(`Maior que: O preço R$${preco} é maior que 50? ${preco > 50}`);

let valorLimite = 20;
console.log(
  `Menor ou Igual: O valor ${valorLimite} é <= 20? ${valorLimite <= 20}`
);

let idadeUsuario = 20;
console.log(
  `Maior ou Igual: A idade ${idadeUsuario} é >= 18? ${idadeUsuario >= 18}`
);

// ==========================================
// 3. OPERADOR TERNÁRIO
// ==========================================

let nota = 7.5;
let resultado = nota >= 7 ? 'Aprovado' : 'Reprovado';
console.log(`Atribuição Condicional: O aluno está ${resultado}`);

let idadePessoa = 15;
let statusIdade = idadePessoa >= 18 ? 'adulto' : 'menor';
console.log(`Verificação de Maioridade: A pessoa é considerada ${statusIdade}`);

// ==========================================
// 4. TEMPLATE LITERALS
// ==========================================

let nomeExercicio = 'Lucas';
console.log(`Placeholder: Olá, ${nomeExercicio}!`);

let produto = 'Mouse Gamer';
let valorUnitario = 150;
let qtd = 3;
console.log(
  `Legibilidade: Compra de ${qtd}x ${produto} por R$${valorUnitario} cada. Total: R$${
    qtd * valorUnitario
  }`
);

// ==========================================
// 5. MENSAGEM PERSONALIZADA COMPLETA
// ==========================================

let nomeFinal = 'Beatriz';
let idadeFinal = 19;

// Decide a frase baseada na idade e monta a string final
let classificacaoFinal = idadeFinal >= 18 ? 'maior de idade' : 'menor de idade';
let mensagemFinal = `Olá, ${nomeFinal}! Você é ${classificacaoFinal} (Idade: ${idadeFinal} anos).`;

console.log('--- RESULTADO FINAL ---');
console.log(mensagemFinal);
