
const envelope = document.querySelector(".envelope");
const botao = document.getElementById("abrir");
const instrucao = document.querySelector(".instrucao");

let aberto = false;

botao.addEventListener("click", () => {

    aberto = !aberto;

    if (aberto) {
        envelope.classList.add("aberto");
        botao.textContent = "FECHAR CARTINHA ✉";
        instrucao.textContent = "Uma surpresa especial para você!";
    } else {
        envelope.classList.remove("aberto");
        botao.textContent = "ABRIR MINHA CARTINHA ✉";
        instrucao.textContent = "Clique no envelope para descobrir sua surpresa.";
    }

});
