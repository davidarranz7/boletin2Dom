//ejercicio1

const titulo = document.getElementById("titulo")

titulo.textContent = "hola mundo"

//eercicio2

const textos = document.getElementsByClassName("texto")

for(let i = 0; i < textos.length; i++){
    textos[i].style.color = "blue"
}

//ejercicio3
const boton = document.getElementById("boton")
const items = document.querySelectorAll(".item")

boton.addEventListener("click",()=>{
    items.forEach((item)=>{
        item.textContent = "Elemento modificado"
        item.style.color = "green"
    });
});


/*para poder restaurarlo 
const boton = document.getElementById("boton");
const items = document.querySelectorAll(".item");

// Guardamos el estado inicial
items.forEach(item => {
    item.dataset.textoInicial = item.textContent;
    item.dataset.colorInicial = getComputedStyle(item).color;
});

let modificado = false;

boton.addEventListener("click", () => {
    items.forEach(item => {
        if (!modificado) {
            item.textContent = "Elemento modificado";
            item.style.color = "green";
        } else {
            item.textContent = item.dataset.textoInicial;
            item.style.color = item.dataset.colorInicial;
        }
    });

    modificado = !modificado;
});
*/

//ejercicio4
const mensaje = document.getElementById("mensaje")

mensaje.textContent = "Texto modificado con JavaScript"
mensaje.style.fontWeight = "bold"

//ejercicio5

const cajas = document.querySelectorAll(".caja")

cajas.forEach((caja)=>{
    caja.style.backgroundColor = "gray"

})

//ejercicio6

const parrafo = document.querySelectorAll(".primero p");
parrafo[1].style.color = "red";

//ejercicio7

const btn = document.getElementById("btn")
const texto = document.getElementById("texto")

btn.addEventListener("click",()=>{
    texto.textContent = "Has hecho clic en el botón"

})

//ejercicio8

const btnCambiar = document.getElementById("btnCambiar");
const notas = document.querySelectorAll(".nota");

btnCambiar.addEventListener("click", () => {
  notas.forEach(nota => {
    nota.textContent = "Aprobado";
    nota.style.color = "green";
  });
});