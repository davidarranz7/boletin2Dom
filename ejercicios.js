//ejercicio1

const titulo = document.getElementById("titulo")

titulo.textContent = "hola mundo"

//eercicio2

const textos = document.getElementsByClassName("texto")

for(let i = 0; i < textos.length; i++){
    textos[i].style.color = "blue"
}

//ejercicio3
const items = document.getElementsByClassName("item")

