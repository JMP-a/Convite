const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const presenca = document.getElementById("presenca").value;

    const numero = "5535997106616";

    let mensagem;

    if (presenca === "sim") {
        mensagem = `Oii! Sou ${nome} e confirmo minha presença na festa!`;
    } else {
        mensagem = `Oii! Sou ${nome} e infelizmente não poderei comparecer à festa.`;
    }

    const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
});