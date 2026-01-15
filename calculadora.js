function calcularImc(){

let peso = document.getElementById("peso").value;
let altura = document.getElementById("altura").value;

let imc = peso / (altura * altura);

if (imc < 18.6) {
    document.getElementById("classificacao").textContent= "Classifição: Abaixo do Peso"; 
} else if (imc >= 18.6 && imc <= 24.9) {
    document.getElementById("classificacao").textContent= "Classifição: Peso Normal"; 
} else if (imc > 24.9 && imc <= 29.9) {
    document.getElementById("classificacao").textContent= "Classifição: Sobrepeso"; 
} else {
    document.getElementById("classificacao").textContent= "Classifição: Obesidade"; 
}

document.getElementById("resultado").textContent= "Imc: " + imc;

}