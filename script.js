// Projeto 3 - Eu ensino JavaScript
// Tema: Saída de Dados e Consola do Navegador
// Turma: 12.º 1 | Grupo 9




// EXEMPLO 1 - CONSOLE.LOG()


// Função que apresenta uma mensagem na consola
function mostrarMensagem() {


    console.log("Olá, mundo!");


}




// EXEMPLO 2 - ALERT()


// Função que apresenta uma janela de aviso
function mostrarAviso() {


    alert("Bem-vindos à nossa aula de JavaScript!");


}




// EXEMPLO 3 - MINI-DESAFIO


// Função que pede confirmação antes de avançar
function iniciarAcao() {


    // Informar na consola que a ação foi iniciada
    console.log("Ação iniciada.");


    // Informar que o programa aguarda uma decisão
    console.log("A aguardar confirmação...");


    // Pedir confirmação ao utilizador
    let resposta = confirm("Pretendes continuar?");


    // Verificar se o utilizador carregou em OK
    if (resposta === true) {


        // Registar a confirmação na consola
        console.log("O utilizador confirmou a ação.");


        // Registar a conclusão da ação
        console.log("Ação concluída com sucesso.");


        // Informar o utilizador
        alert("Ação concluída com sucesso!");


    } else {


        // Registar o cancelamento na consola
        console.log("O utilizador cancelou a ação.");


        // Informar o utilizador
        alert("Ação cancelada!");


    }


}