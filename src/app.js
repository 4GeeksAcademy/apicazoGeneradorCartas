
window.onload = function() {

  const myBoton = document.getElementById("boton");

  let arrayPalo =  ['♠', '♥', '♦', '♣']
  let arrayNumero = ["A", "2" , "3" , "4" , "5" , "6" , "7" , "8" , "9", "10" , "J" , "Q" , "K"]

  let paloSup = document.querySelector("#palo-superior");
  let paloInf = document.querySelector("#palo-inferior");
  let numero  = document.getElementById("numero");
  
  
  document.addEventListener("click", cambiarCarta());
  
  function cambiarCarta(){
  
    let paloAleatorio = Math.floor(Math.random() * arrayPalo.length);
    let numeroAleatorio = Math.floor(Math.random() * arrayNumero.length);

    
  
    paloSup.innerHTML = arrayPalo[paloAleatorio];
    paloInf.innerHTML = arrayPalo[paloAleatorio];
    numero.innerHTML = arrayNumero[numeroAleatorio];

    if (arrayPalo[paloAleatorio] === '♥' || arrayPalo[paloAleatorio] === '♦') {
      paloSup.style.color = "red";
      paloInf.style.color = "red";
      numero.style.color = "red";
    } else {
      paloSup.style.color = "black";
      paloInf.style.color = "black";
      numero.style.color = "black";
    }
  
  
  }
  setInterval(cambiarCarta, 10000);
  myBoton.addEventListener("click", cambiarCarta);
} 




