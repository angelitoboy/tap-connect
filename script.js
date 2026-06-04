document
.getElementById("formulario")
.addEventListener("submit", function(e){

e.preventDefault();

let nombre =
document.querySelector("input").value;

let mensaje =
document.querySelector("textarea").value;

let texto =
`Hola, soy ${nombre}. ${mensaje}`;

window.open(
`https://wa.me/51978390733?text=${encodeURIComponent(texto)}`,
"_blank"
);

});