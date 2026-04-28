let productoActual = null;

function abrirModal(producto) {
  productoActual = producto;

  document.getElementById("nombreProducto").innerText = producto.nombre;

  document.getElementById("cantidad").value = 1;

  new bootstrap.Modal(document.getElementById("modalCarrito")).show();
}

function confirmarAgregar() {
  let cantidad = parseInt(document.getElementById("cantidad").value);

  if (cantidad <= 0) {
    alert("Cantidad inválida");
    return;
  }

  agregarAlCarrito(productoActual, cantidad);

  bootstrap.Modal.getInstance(
    document.getElementById("modalCarrito")
  ).hide();

  alert("Agregado al carrito");
}

function actualizarContador() {
  let carrito = obtenerCarrito();
  let total = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  let badge = document.getElementById("contadorCarrito");
  if (badge) badge.innerText = total;
}

actualizarContador();