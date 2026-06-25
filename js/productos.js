// ===============================
// 📦 Productos con Stock Inicial
// ===============================
const productosBase = [
  { nombre: "Procesador Intel i7-12700", foto: "img/Intel-i7.png", precio: 350000, descripcion: "Intel Core i7 12ª gen, 8 núcleos/16 hilos.", stock: 100 },
  { nombre: "Procesador AMD Ryzen 7 5800X", foto: "img/Ryzen7.png", precio: 330000, descripcion: "Ryzen 7 de alto rendimiento para gaming y streaming.", stock: 100 },
  { nombre: "GPU NVIDIA RTX 4070", foto: "img/4070rtx.png", precio: 750000, descripcion: "Tarjeta de video para gaming en altas resoluciones.", stock: 100 },
  { nombre: "GPU AMD Radeon RX 7800XT", foto: "img/7800rx.png", precio: 680000, descripcion: "Alternativa potente para gaming y edición.", stock: 100 },
  { nombre: "Memoria RAM 16GB DDR4 3200MHz", foto: "img/Ram16gb.png", precio: 45000, descripcion: "Kit 2x8GB, baja latencia.", stock: 100 },
  { nombre: "SSD NVMe 1TB", foto: "img/M.2-1TB.png", precio: 95000, descripcion: "Alto rendimiento con lectura/escritura rápida.", stock: 100 },
  { nombre: "Placa Madre ATX Z690", foto: "img/PlacaMadre.png", precio: 180000, descripcion: "Soporta CPUs Intel y múltiples puertos M.2.", stock: 100 },
  { nombre: "Fuente 650W 80+ Gold", foto: "img/FuentePoder650G.png", precio: 65000, descripcion: "Eficiente y confiable para rigs gaming.", stock: 100 },
  { nombre: "Gabinete ATX RGB", foto: "img/GabineteMSI.png", precio: 42000, descripcion: "Diseño con buen flujo y panel lateral.", stock: 100 },
  { nombre: "Monitor 27'' 144Hz", foto: "img/MonitorMSI.png", precio: 220000, descripcion: "Pantalla IPS para gaming competitivo.", stock: 100 },
  { nombre: "Teclado mecánico RGB", foto: "img/TecladoRedDragon.png", precio: 35000, descripcion: "Switches táctiles y cable USB-C.", stock: 100 },
  { nombre: "Mouse Razer viper v3 hyperspeed", foto: "img/MouseRazer.png", precio: 70000, descripcion: "Sensor óptico para máxima precisión.", stock: 100 }
];

// ===============================
// 🛠️ Utilidades de almacenamiento
// ===============================
function cargarProductos() {
  let data = localStorage.getItem("productos");
  if (!data) {
    localStorage.setItem("productos", JSON.stringify(productosBase));
    return [...productosBase];
  }
  try {
    const arr = JSON.parse(data);
    // si hay productos sin stock, los inicializamos a 100
    arr.forEach(p => { if (typeof p.stock !== "number") p.stock = 100; });
    return arr;
  } catch {
    localStorage.setItem("productos", JSON.stringify(productosBase));
    return [...productosBase];
  }
}
function guardarProductos(arr) {
  localStorage.setItem("productos", JSON.stringify(arr));
}
function cargarCart() {
  try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; }
}
function guardarCart(c) {
  localStorage.setItem("cart", JSON.stringify(c));
}

let productos = cargarProductos();

// ===============================
// 💲 Formatear precios
// ===============================
function formatPrice(n) {
  return new Intl.NumberFormat('es-CL').format(n);
}

// ===============================
// 🖼️ Render destacados en index
// ===============================
function mostrarDestacados() {
  const cont = document.getElementById('featured-products');
  if (!cont) return;
  cont.innerHTML = '';
  productos.slice(0, 4).forEach(p => {
    cont.innerHTML += `
      <div class="col-md-3 col-12 mb-3">
        <div class="card product-card h-100">
          <img src="${p.foto}" class="card-img-top foto" alt="${p.nombre}">
          <div class="card-body text-center">
            <h5 class="card-title">${p.nombre}</h5>
            <p class="card-text">$${formatPrice(p.precio)}</p>
            <p class="text-muted">Stock: ${p.stock} unidades</p>
            <div class="d-flex gap-2 justify-content-center">
              <a href="detalleProducto.html?nombre=${encodeURIComponent(p.nombre)}" class="btn btn-outline-primary">Ver detalle</a>
              <button class="btn btn-success" onclick='addToCartByName(${JSON.stringify(p.nombre)})' ${p.stock<=0?"disabled":""}>Añadir</button>
            </div>
          </div>
        </div>
      </div>`;
  });
}

// ===============================
// 📋 Render lista en productos.html
// ===============================
function mostrarListado() {
  const cont = document.getElementById('productos-list');
  if (!cont) return;
  cont.innerHTML = '';
  productos.forEach((p) => {
    cont.innerHTML += `
      <div class="col-md-4 col-12 mb-3">
        <div class="card product-card h-100">
          <img src="${p.foto}" class="card-img-top foto" alt="${p.nombre}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${p.nombre}</h5>
            <p class="card-text mb-1">$${formatPrice(p.precio)}</p>
            <p class="card-text flex-grow-1">${p.descripcion}</p>
            <p class="text-muted">Stock: ${p.stock} unidades</p>
            <div class="d-flex justify-content-between gap-2">
              <a href="detalleProducto.html?nombre=${encodeURIComponent(p.nombre)}" class="btn btn-primary">Ver detalle</a>
              <button class="btn btn-success" onclick='addToCartByName(${JSON.stringify(p.nombre)})' ${p.stock<=0?"disabled":""}>Añadir</button>
            </div>
          </div>
        </div>
      </div>`;
  });
}

// ===============================
// 🛒 Carrito + control de stock
// ===============================
function addToCartByName(nombre) {
  productos = cargarProductos();          // refresca por si hubo cambios externos
  let cart = cargarCart();

  const prod = productos.find(p => p.nombre === nombre);
  if (!prod) { alert("Producto no encontrado"); return; }
  if (prod.stock <= 0) { alert("Producto sin stock"); return; }

  // Descontar 1 del stock
  prod.stock -= 1;
  guardarProductos(productos);

  // Agregar al cart
  const item = cart.find(i => i.nombre === prod.nombre);
  if (item) {
    item.cantidad += 1;
  } else {
    // No incluimos imagen para evitar undefined en el carrito (tú dijiste que no es necesaria)
    cart.push({ nombre: prod.nombre, precio: prod.precio, cantidad: 1 });
  }
  guardarCart(cart);

  // Refrescos suaves
  actualizarBadge();
  mostrarListado();
  mostrarDestacados();
}

function addToCart(index){
  // compatibilidad si alguna vista antigua llama por índice
  if (Number.isInteger(index) && index >= 0 && index < productos.length) {
    addToCartByName(productos[index].nombre);
  }
}

function actualizarBadge() {
  const cart = cargarCart();
  const total = cart.reduce((acc, p) => acc + (p.cantidad || 0), 0);
  document.querySelectorAll(".badge-carrito").forEach(b => b.textContent = total);
}

// ===============================
// 🚀 Inicialización
// ===============================
document.addEventListener('DOMContentLoaded', () => {
  mostrarDestacados();
  mostrarListado();
  actualizarBadge();
});

// Exponer en window (por si el scope estricto bloquea el acceso desde HTML)
window.addToCartByName = addToCartByName;
window.addToCart = addToCart;
window.actualizarBadge = actualizarBadge;
