// Usuarios de prueba
const usuarios = [
  { usuario: "admin", password: "1234" },
  { usuario: "usuario1234", password: "1234" }
];

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const user = document.getElementById("usuario").value.trim();
  const pass = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje");

  const encontrado = usuarios.find(u => u.usuario === user && u.password === pass);

  if (encontrado) {
    mensaje.innerHTML = `<span class="text-success">✅ Bienvenido, ${user}!</span>`;
    localStorage.setItem("usuarioActivo", user);

    setTimeout(() => {
      if (user.toLowerCase() === "admin") {
        window.location.href = "admin.html"; // Redirige al panel de administrador
      } else {
        window.location.href = "index.html"; // Redirige al inicio normal
      }
    }, 1500);

  } else {
    mensaje.innerHTML = `<span class="text-danger">❌ Usuario o contraseña incorrectos</span>`;
  }
});
