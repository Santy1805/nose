let usuarioCorrecto = "admin";
let claveCorrecta = "1234";

function login() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("clave").value;

    if (user == usuarioCorrecto && pass == claveCorrecta) {
        window.location.href = "index.html"; 
    } else {
        document.getElementById("mensaje").textContent = "Usuario o contraseña incorrectos";
    }
}