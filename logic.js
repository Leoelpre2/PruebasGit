const boton = document.getElementById('boton');
const boton2 = document.getElementById('boton2');
var contador = 0;
boton2.addEventListener('click', () =>{
    contador ++;
    obtenerContador();
    console.log('Botón 2 clickeado!');
})
boton.addEventListener('click', () =>{
    contador ++;
    obtenerContador();
    console.log('Botón clickeado!');
})

function obtenerContador(){
    if(contador > 2){
        console.log("El pepe :v");
        contador = 0;
    } 
    return contador;
}
   