function mostrarPantalla(idPantalla) {
  const pantallas = document.querySelectorAll(".pantalla");
 
  pantallas.forEach(function (pantalla) {
    pantalla.classList.remove("activa");
  });
 
  const pantallaActiva = document.getElementById(idPantalla);
  if (pantallaActiva) {
    pantallaActiva.classList.add("activa");
  }
}
 
function irAOferta(nombre, precio, descripcion, imagen) {
  const nombreOferta = document.getElementById("ofertaNombre");
  const precioOferta = document.getElementById("ofertaPrecio");
  const descripcionOferta = document.getElementById("ofertaDescripcion");
  const imagenOferta = document.getElementById("ofertaImagen");
 
  if (nombreOferta) {
    nombreOferta.textContent = nombre;
  }
 
  if (precioOferta) {
    precioOferta.textContent = precio;
  }
 
  if (descripcionOferta) {
    descripcionOferta.textContent = descripcion;
  }
 
  if (imagenOferta) {
    imagenOferta.src = imagen;
    imagenOferta.alt = nombre;
  }
 
  mostrarPantalla("oferta");
}
 
document.addEventListener("DOMContentLoaded", function () {
  mostrarPantalla("inicio");
});
 