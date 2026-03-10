// Cria uma variável chamada "bnt"
// document.getElementById procura um elemento no HTML pelo ID
// "toggle-btn" é o botão que abre e fecha o menu
const bnt = document.getElementById("botao");

// Cria uma variável chamada "menulat"
// Aqui o JavaScript está pegando o elemento do HTML que tem o id "menu-h"
// Esse é o seu menu lateral
const menulat = document.getElementById("menu-h");


// Cria uma variável chamada "conteudo"
// Ele pega o elemento que tem id "conteudo"
// Esse é o <main> do site, ou seja, o conteúdo principal da página
const conteudo = document.getElementById("conteudo");

bnt.addEventListener("click", function(){

    // Aqui adiciona ou remove a classe "botao-movido"
    // Essa classe move o botão de posição
    // para acompanhar o menu quando ele fecha
    bnt.classList.toggle("botao-movido");

    // classList permite manipular classes CSS pelo JavaScript
    // toggle significa:
     // se a classe existir -> remove
    // se a classe não existir -> adiciona

    // Aqui adiciona ou remove a classe "menu-fechado" no menu
    // Essa classe no CSS diminui a largura do menu
    menulat.classList.toggle("menu-fechado");

    
    
    
    // Aqui adiciona ou remove a classe "main-expandido"
    // Isso faz o conteúdo principal mover para o lado
    // para ocupar o espaço quando o menu fecha
    conteudo.classList.toggle("main-expandido");
    
});