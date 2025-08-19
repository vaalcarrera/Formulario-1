const form = document.getElementById("datosPersonales");
const btnContraste = document.getElementById("btn-contraste");

form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valido = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    //NOMBRE:
    const nombre = document.getElementById("nombre").value.trim();
    if(nombre === "") {
        document.getElementById("error-nombre").textContent = "El nombre es requerido";
        valido = false;
    }

    //APELLIDO:
    const apellido = document.getElementById("apellido").value.trim();
    if(apellido === "") {
        document.getElementById("error-apellido").textContent = "El apellido es requerido";
        valido = false;
    }

    //EMAIL:
    const email = document.getElementById("email").value.trim();
    const regexEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(email === "") {
        document.getElementById("error-email").textContent = "El email es obligatorio";
        valido = false;
    } else if(!regexEmail.test(email)) {
        document.getElementById("error-email").textContent = "El email no es válido";
        valido = false;
    }

    //FECHA DE NACIMIENTO:
    const fecha_nacimiento = document.getElementById("fecha_nacimiento").value.trim();
    if(fecha_nacimiento === "") {
        document.getElementById("error-nacimiento").textContent = "La fecha de nacimiento es requerida";
        valido = false;
    }

    //PAIS DE RESIDENCIA:
    const pais_residencia = document.getElementById("pais_residencia").value.trim();
    if(pais_residencia === "") {
        document.getElementById("error-residencia").textContent = "El país de residencia es requerido";
        valido = false;
    }

    if(valido) {
        if(confirm("Formulario enviado correctamente.")) {
          form.reset();
        }
    }
});

//BOTÓN DE ALTO CONTRASTE

btnContraste.addEventListener("click", function() {
  document.body.classList.toggle("high-contrast");
  if(document.body.classList.contains("high-contrast")) {
    btnContraste.textContent = "Contraste normal";
  } else {
    btnContraste.textContent = "Contraste alto";
  }
});