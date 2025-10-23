document.addEventListener('DOMContentLoaded', function () {
    const buscadorForm = document.getElementById('buscadorForm');
    const cedulaInput = document.getElementById('cedula');
    const resultadoContainer = document.getElementById('resultado');

    const empleados = {
        '109110338': { nombre: 'Pedro Miranda', apellido: 'Gómez', lugar: 'San José', foto: 'usuario1.png' },
        '209110338': { nombre: 'Karla Castro', apellido: 'López', lugar: 'Heredia', foto: 'usuario2.png' },
        '309110338': { nombre: 'Oscar Soto', apellido: 'Pérez', lugar: 'Alajuela', foto: 'usuario3.png' },
        '409110338': { nombre: 'Rebeca Suarez', apellido: 'Ramírez', lugar: 'Cartago', foto: 'usuario4.png' },
        '509110338': { nombre: 'Pablo Coto', apellido: 'Vargas', lugar: 'Guanacaste', foto: 'usuario5.png' }
    };

    buscadorForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const cedula = cedulaInput.value.trim();

        // --- CASO 1: Campo vacío ---
        if (cedula === '') {
            mostrarAlerta("Por favor ingresa una cédula antes de buscar.", "error");
            return;
        }

        // --- CASO 2: Cédula existe ---
        if (empleados[cedula]) {
            mostrarResultado(empleados[cedula]);
        } 
        // --- CASO 3: Cédula NO existe ---
        else {
            resultadoContainer.innerHTML = `
                <select class="form-select w-50 mx-auto">
                    <option>El usuario NO existe</option>
                </select>
            `;
            mostrarAlerta("La cédula ingresada no corresponde a ningún empleado.", "error");
        }
    });

    // Función para mostrar tarjeta del empleado + alerta verde
    function mostrarResultado(empleado) {
        resultadoContainer.innerHTML = `
            <div class="card mx-auto" style="max-width: 200px;">
                <img src="imagenes/${empleado.foto}" class="card-img-top" alt="Foto de ${empleado.nombre}">
                <div class="card-body">
                    <h5 class="card-title">${empleado.nombre} ${empleado.apellido}</h5>
                    <p class="card-text"><strong>Lugar:</strong> ${empleado.lugar}</p>
                </div>
            </div>
        `;
        mostrarAlerta("Empleado encontrado con éxito.", "success");
    }

    // Función para mostrar alerta con Lottie
    function mostrarAlerta(mensaje, tipo) {
        let lottieUrl = tipo === "success"
            ? "https://lottie.host/embed/f0f2ad66-9aad-456d-86d7-4ad854b28a90/cBevWscPdZ.json"
            : "https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json";

        Swal.fire({
            title: tipo === "success" ? "¡Éxito!" : "Error",
            html: `<iframe src="${lottieUrl}" width="250" height="200" frameborder="0"></iframe><p>${mensaje}</p>`,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Entendido"
        });
    }
});

// Función para limpiar campos y resultados
function limpiar() {
    document.getElementById("cedula").value = "";
    document.getElementById("resultado").innerHTML = "";
}
