// 1. Armazenamento de dados
const quotes = [
    { text: "A", author: "A" },
    { text: "B", author: "B" },
    { text: "C", author: "C" },
    { text: "D", author: "D" },
    { text: "E", author: "E" },
];

// 2. Conexão com o DOM (HTML)
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteCount = document.getElementById("quote-count");
const newQuoteBtn = document.getElementById("new-quote-btn");

// 3. Funções de lógica

// Cria uma variável global (acessível para todas as funções) que controla
// o índice da última citação exibida
let lastIndex = -1;

// Cria uma variável global que armazena o número de citações geradas
let quoteCounter = 0;

function updateDOM(quoteObject) {
    // Pega o texto do objeto e o insere no elemento <p id="quote-text">
    quoteText.textContent = quoteObject.text;

    // Pega o autor do objeto e o insere no elemento <p id="quote-author">
    // Concatenamos a string "- " na frente para o formato correto
    quoteAuthor.textContent = `- ${quoteObject.author}`;

    // Pega o contador de citações geradas e o insere no elemento <p id="quote-count">
    // Concatenamos a string "Citações Geradas: " na frente para o formato correto
    quoteCount.textContent = `Citações Geradas: ${quoteCounter}`;

    // Registra a citação na Console do navegador
    console.log(`${quoteObject.text} - ${quoteObject.author}`);
}

function generateQuote() {
    let randomIndex;

    // "Math.random()" gera um número aleatório inteiro entre 0 e 1.
    // "Math.random() * quotes.length" multiplica o número aleatório pelo
    // tamanho do vetor de citações.
    // "Math.floor" arredonda o número para o inteiro mais próximo para baixo
    // (ex: 7.9 vira 7), garantindo que seja um índice válido dentro do vetor.
    // Ex: Math.floor(0.75 * 8) = 6

    // O loop 'while' garante que o código dentro dele só pare
    // quando a condição for FALSA (ou seja, quando for um índice diferente)
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex); // Repetir se o novo índice for igual ao anterior

    // Atualização da variável de estado
    // Agora que temos um índice diferente do anterior, ele se torna o último índice utilizado:
    lastIndex = randomIndex;

    // Incrementa o contador global que controla o número de citações geradas
    quoteCounter++;

    const randomQuote = quotes[randomIndex];

    updateDOM(randomQuote);
}

// 4. Conexão dos eventos

// Associa a função generateQuote() ao clique do botão
newQuoteBtn.addEventListener("click", generateQuote);

// Chama a função uma vez para exibir a primeira citação ao carregar a página
generateQuote();