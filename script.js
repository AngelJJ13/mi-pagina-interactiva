document.getElementById("btnColor").addEventListener("click", function() {

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let colorAleatorio = "rgb(" + r + "," + g + "," + b + ")";

    document.getElementById("caja").style.backgroundColor = colorAleatorio;

    console.log("Color cambiado correctamente");
});