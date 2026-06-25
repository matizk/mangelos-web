const CART_KEY = 'tienda_pc_cart';

function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function addToCart(item){
  let cart = getCart();
  const idx = cart.findIndex(p => p.nombre === item.nombre);
  if(idx >= 0){ cart[idx].cantidad += item.cantidad; }
  else { cart.push(item); }
  saveCart(cart);
  alert("Producto agregado al carrito");
}

function removeFromCart(nombre){
  let cart = getCart().filter(p => p.nombre !== nombre);
  saveCart(cart);
  renderCart();
}

function clearCart(){
  localStorage.removeItem(CART_KEY);
  renderCart();
}

function renderCart(){
  const cont = document.getElementById('carrito-container');
  if(!cont) return;
  const cart = getCart();
  if(cart.length === 0){
    cont.innerHTML = "<p>El carrito está vacío.</p>";
    return;
  }
  let total = 0;
  cont.innerHTML = `
    <table class="table">
      <thead><tr><th>Imagen</th><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr></thead>
      <tbody>
        ${cart.map(p => {
          const sub = p.precio * p.cantidad;
          total += sub;
          return `
            <tr>
              <td><img src="${p.foto}" width="80"></td>
              <td>${p.nombre}</td>
              <td>$${p.precio.toLocaleString()}</td>
              <td>${p.cantidad}</td>
              <td>$${sub.toLocaleString()}</td>
              <td><button class="btn btn-danger btn-sm" onclick="removeFromCart('${p.nombre}')">Eliminar</button></td>
            </tr>`;
        }).join('')}
      </tbody>
    </table>
    <h5>Total: $${total.toLocaleString()}</h5>
    <button class="btn btn-warning" onclick="clearCart()">Vaciar carrito</button>
  `;
}
