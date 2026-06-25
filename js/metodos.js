// js/metodos.js
window.onload = function(){
  const form = document.getElementById('datos'); // tu formulario de registro usa id="datos" en formulario2.html
  if(!form) return;

  form.addEventListener('submit', function(event){
    let errores = [];
    const nombre = document.getElementById('nom').value.trim();
    const email = document.getElementById('correo').value.trim();
    const pass = document.getElementById('pass').value.trim();

    if(!nombre) errores.push('El nombre no puede quedar vacío.');
    if(nombre.length > 100) errores.push('El nombre excede 100 caracteres.');

    if(!email) {
      errores.push('El correo no puede quedar vacío.');
    } else {
      if(email.length > 100) errores.push('El correo excede 100 caracteres.');
      const domainRegex = /@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
      if(!domainRegex.test(email)) errores.push('Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.');
    }

    if(!pass) errores.push('La contraseña es requerida.');
    if(pass.length < 4 || pass.length > 10) errores.push('La contraseña debe tener entre 4 y 10 caracteres.');

    const erroresDiv = document.getElementById('errores');
    if(errores.length > 0){
      erroresDiv.innerHTML = errores.join('<br>');
      event.preventDefault();
    } else {
      erroresDiv.innerHTML = '';
      // opcional: guardar usuario en localStorage o enviar a API
      const usuarios = JSON.parse(localStorage.getItem('usuarios_tienda') || '[]');
      usuarios.push({ nombre, email, pass });
      localStorage.setItem('usuarios_tienda', JSON.stringify(usuarios));
      alert('Registro completo (simulado).');
      // event.preventDefault(); // quitar para permitir submit real
      event.preventDefault(); // mantenemos prevent para que no intente enviar a servidor real
      form.reset();
    }
  });
};
