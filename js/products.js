async function cargarProductos(page = 1) {
  const res = await obtenerProductos(page);

  mostrarProductos(res.data);
  crearPaginacion(res.totalPages, page);
}

function formatearPrecio(num) {
  return num.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN"
  });
}

function mostrarProductos(productos) {
  const cont = document.getElementById("contenedorProductos");
  cont.innerHTML = "";

  productos.forEach(p => {

    let precioHTML = "";

    if (p.precioOriginal) {
      precioHTML = `
        <p class="mb-1">
          <span style="text-decoration: line-through; color: gray;">
            ${formatearPrecio(p.precioOriginal)}
          </span>
          <span style="color: red; font-weight: bold;">
            ${formatearPrecio(p.precio)}
          </span>
        </p>
        <p style="color: red;">-${p.descuento}%</p>
      `;
    } else {
      precioHTML = `<p>${formatearPrecio(p.precio)}</p>`;
    }

    cont.innerHTML += `
      <div class="col-lg-3 col-md-4 col-sm-12 mb-4">
        <div class="card">

          <div class="product-image">
            <img src="${p.imagenFront}" class="front">
            <img src="${p.imagenBack}" class="back">
          </div>

          <div class="card-body">
            <h6>${p.marca}</h6>
            <h5>${p.nombre}</h5>

            ${precioHTML}

            <button class="btn btn-agrcarrito"
              onclick='abrirModal(${JSON.stringify(p)})'>
              Agregar
            </button>
          </div>

        </div>
      </div>
    `;
  });
}

function crearPaginacion(total, actual) {
  const pag = document.getElementById("paginacion");
  pag.innerHTML = "";

  for (let i = 1; i <= total; i++) {
    pag.innerHTML += `
      <li class="page-item ${i === actual ? "active" : ""}">
        <a class="page-link" onclick="cargarProductos(${i})">${i}</a>
      </li>
    `;
  }
}

cargarProductos();