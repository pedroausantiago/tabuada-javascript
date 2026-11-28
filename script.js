let gerar = document.getElementById("gerar");
let resultado = document.getElementById("resultado");

gerar.addEventListener("click", function () {
    let valor = document.getElementById("numero").value;

    resultado.innerHTML = "";

    if (valor == "") {
        resultado.innerHTML = "Digite um número!";
    } else {
        let numero = Number(valor);

        for (let i = 1; i <= 10; i++) {
            resultado.innerHTML += "<p>" + numero + " x " + i + " = " + (numero * i) + "</p>";
        }
    }
});