const diminuirBT = document.getElementById("diminuirBT");
const reiniciarBT = document.getElementById("reiniciarBT");
const aumentarBT = document.getElementById("aumentarBT");
const contarLabel = document.getElementById("contarLabel");
const clicouTotal = document.getElementById("clicouTotal");
let contar = 0;
let clicou = 0;


diminuirBT.onclick = function () {
    if (contar > 0) {
        contar--;
    }
    contarLabel.textContent = contar;
    atualizarTotal();
}

reiniciarBT.onclick = function () {
    contar = 0;
    contarLabel.textContent = contar;
    atualizarTotal();
}

aumentarBT.onclick = function () {
    contar++;
    contarLabel.textContent = contar;
    atualizarTotal();
}

function atualizarTotal() {
    clicou++;
    clicouTotal.textContent = "Clicou " + clicou + " vezes.";
}
   
